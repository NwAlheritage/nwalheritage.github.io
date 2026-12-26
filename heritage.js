/* Shared website navigation and the featured gallery. */
;(() => {
  const menu = document.querySelector('.site-menu');
  const primary = Array.from(document.querySelectorAll('.primary a'));
  const initial = primary.find(tab => tab.hasAttribute('aria-current'));
  function locationChanged() {
    menu.open = false;
    const active = location.hash === '#timeline' ? primary[4] :
      location.hash === '#archive' ? primary[1] : location.hash === '#florence' &&
      document.body.classList.contains('page-journal') ? primary[0] : initial;
    primary.forEach(tab => {
      if (tab === active) tab.setAttribute('aria-current', 'page');
      else tab.removeAttribute('aria-current');
    });
  }
  locationChanged();
  window.addEventListener('hashchange', locationChanged);
  document.addEventListener('click', e => {
    if (!menu.contains(e.target) || e.target.closest('a')) menu.open = false;
    if (e.target.closest('a[href="journal.html#timeline"]') && document.body.classList.contains('page-journal')) {
      const timeline = document.getElementById('timeline');
      timeline.open = true;
    }
  });
  document.addEventListener('keydown', e => {
    if (menu.open && e.key === 'Escape') {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
  document.addEventListener('focusin', e => { if (!menu.contains(e.target)) menu.open = false; });
  const stage = document.querySelector('.exhibition');
  if (!stage) return;
  const images = JSON.parse(document.getElementById('prints').textContent);
  const cover = stage.querySelector('img');
  const link = stage.querySelector('.print-link');
  const caption = link.querySelector('span');
  const controls = stage.querySelector('.print-controls');
  const view = document.querySelector('.print-view');
  const print = view.querySelector('img');
  let index = 0;
  function turn(step) {
    index = (index + step + images.length) % images.length;
    const [file, title, credit, alt] = images[index];
    cover.src = print.src = link.href = file;
    cover.alt = print.alt = alt;
    caption.textContent = view.querySelector('strong').textContent = title;
    view.querySelector('figcaption span').textContent = credit;
    controls.querySelector('b').textContent = String(index+1).padStart(2, '0');
  }
  controls.hidden = false;
  controls.querySelectorAll('button').forEach((button,i) => button.addEventListener('click', () => turn(i ? 1 : -1)));
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || !view.showModal) return;
    event.preventDefault();
    view.showModal();
  });
  view.addEventListener('click', event => { if (event.target === view) view.close(); });
  let touch;
  stage.addEventListener('touchstart', e => { touch = e.touches.length === 1 ? e.touches[0] : null; }, {passive:true});
  stage.addEventListener('touchend', e => {
    if (!touch) return;
    const point = e.changedTouches[0];
    const dx = point.screenX - touch.screenX;
    const dy = point.screenY - touch.screenY;
    if (Math.abs(dx) > Math.max(44,Math.abs(dy)*1.6)) turn(dx < 0 ? 1 : -1);
    touch = null;
  }, {passive:true});
  for (const area of [view,stage]) area.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      turn(e.key === 'ArrowLeft' ? -1 : 1);
    }
  });
})();

// These enhancements leave the article, story and date records intact for both app readers.
;(() => {
  const element = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  const photo = id => {
    const figure = window.renderHeritageLandmarkPhoto?.(id);
    const image = figure?.querySelector('img');
    if (!image) return null;
    image.loading = 'lazy';
    return figure;
  };

  const front = document.querySelector('.page-journal main > div.article');
  const study = document.querySelector('#florence-from-above.article h2');
  if (front && study) {
    // A contemporary landmark in the study. The archival aerial is not cleared for publication.
    const cover = photo('florence-methodist');
    if (cover) {
      const feature = element('div', 'journal-feature');
      const link = element('a', 'journal-teaser');
      link.href = '#florence-from-above';
      link.append(element('span', 'eyebrow', 'Photographic research'),
        element('h3', '', study.textContent),
        element('p', '', 'Additions to First Methodist Church and a new courthouse help date an aerial photograph of downtown Florence.'),
        element('span', 'reading-action', 'Read the article'));
      feature.append(cover, link);
      const title = front.querySelector('h2');
      title.replaceChildren(element('span', 'folio-rule', 'The'), ' Heritage Journal');
      front.querySelector('.eyebrow').remove();
      front.querySelector('.article-index-panel').prepend(front.querySelector('.notice'));
      title.after(feature);
      front.classList.add('journal-front');
    }
  }

  const album = document.querySelector('.page-people .story-preview > a[href="#remembering-belgreen"]');
  const drawing = album?.querySelector('img');
  const graduation = document.querySelector('#remembering-belgreen img[src$="belgreen-graduation-bray-2018.jpg"]');
  if (drawing && graduation) {
    album.classList.add('school-album');
    const prints = [drawing, graduation.cloneNode(false)].map(image => {
      const mount = element('span', 'album-print');
      image.loading = 'lazy';
      mount.append(image);
      return mount;
    });
    album.replaceChildren(...prints, element('small', '', "Drawing by Kaleb Bray. Photo from his collection."));
    const preview = album.parentElement;
    const line = Array.from(document.querySelectorAll('#remembering-belgreen p'))
      .find(p => p.textContent.startsWith('I walked into Belgreen School'));
    if (line) preview.querySelector('p').textContent = line.textContent;
    const intro = preview.previousElementSibling;
    if (intro?.tagName === 'P') {
      intro.before(element('p', 'album-intro', "Family memories in our neighbors’ own words"));
      preview.after(intro);
    }
  }

  const timeline = document.querySelector('#timeline.regional-dates');
  const region = timeline?.querySelector('.chronology');
  const rows = Array.from(region?.querySelectorAll('dl > dt, dl > dd') || []);
  if (!rows.length) return;
  const tools = element('div', 'timeline-tools');
  const period = element('select');
  period.setAttribute('aria-label', 'Filter events by period');
  period.add(new Option('All years', ''));
  const count = element('span');
  count.setAttribute('role', 'status');
  tools.append(period, count);
  region.before(tools);
  const groups = [];
  for (const row of rows) {
    if (row.tagName === 'DT') {
      const year = row.textContent.trim();
      const start = Math.floor(parseInt(year, 10) / 50) * 50;
      groups.push({year, start, title: row, events: []});
    } else groups.at(-1)?.events.push(row);
  }
  for (const start of new Set(groups.map(g => g.start))) {
    if (Number.isFinite(start)) period.add(new Option(start + ' to ' + (start + 49), String(start)));
  }
  const refresh = () => {
    let total = 0;
    for (const group of groups) {
      const hide = period.value !== '' && Number(period.value) !== group.start;
      group.title.hidden = hide;
      for (const row of group.events) row.hidden = hide;
      if (!hide) total += group.events.length;
    }
    count.textContent = total + (total === 1 ? ' event' : ' events');
    region.scrollTop = 0;
  };
  period.addEventListener('change', refresh);
  refresh();

  // Match a source as well as a year. Multiple events may share a year or a source.
  const subjects = [
    ['1818', 'florence-from-above.html#wilson-park', 'florence-wilson-park'],
    ['1888 (circa)', 'heritage-maps.html#tuscumbia-depot', 'tuscumbia-depot'],
    ['1894', 'florence-from-above.html#trinity-episcopal', 'florence-trinity-episcopal'],
    ['1924', 'florence-from-above.html#methodist', 'florence-methodist'],
    ['1926', 'heritage-maps.html#florence-medical-arts', 'florence-medical-arts'],
    ['1927', 'heritage-maps.html#muscle-shoals-howell-graves', 'muscle-shoals-howell-graves'],
    ['1963', 'florence-from-above.html#first-baptist', 'florence-first-baptist'],
    ['2022', 'heritage-maps.html#belgreen-old-town', 'belgreen-old-town']
  ];
  function illustrate() {
    if (!timeline.open) return;
    timeline.removeEventListener('toggle', illustrate);
    for (const [year, source, id] of subjects) {
      const entry = groups.find(g => g.year === year)?.events.find(row =>
        row.querySelector('a[href="' + source + '"]'));
      if (!entry) continue;
      const figure = photo(id);
      if (figure) entry.append(figure);
    }
  }
  timeline.addEventListener('toggle', illustrate);
  illustrate();
})();

// Keep search offline. Each row contains a destination, title, collection and search terms.
;(() => {
  const dialog = document.getElementById('finder');
  const trigger = document.querySelector('.lookup');
  if (!trigger || !dialog?.showModal) return;
  const field = dialog.querySelector('input');
  const status = dialog.querySelector('.finder-count');
  const results = dialog.querySelector('.finder-results');
  const fold = value => value.normalize('NFKD').toLowerCase()
    .replace(/[\u0300-\u036f.'’]/g, '').replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim();
  const entries = [
    ["index.html#communities", "Our communities", "Explore", "towns cities"],
    ["heritage-maps.html", "Community Heritage Maps", "Explore", "landmarks places map"],
    ["journal.html", "The Heritage Journal", "Journal", "articles research history"],
    ["people.html", "The People Who Made Us", "People", "stories family memories"],
    ["index.html#archive", "Historical archives", "Archives", "photographs documents architecture"],
    ["journal.html#timeline", "Regional timeline", "Timeline", "history chronology dates events 1818 1820 1821 1822 1824 1826 1830 1832 1834 1836 1837 1838 1845 1855 1878 1879 1880 1881 1885 1887 1888 1890 1894 1902 1904 1907 1911 1913 1917 1918 1923 1924 1925 1926 1927 1930s 1933 1934 1942 1959 1960 1962 1963 1965 1966 1968 1969 1973 1974 1976 1978 1984 1985 2002 2016 2019 2020 2021 2022 2026"],
    ["index.html#submit", "Share your story", "Contribute", "submit submission email draft photographs contact"],
    ["index.html#home", "Downtown Florence, circa 1940s", "Featured photograph", "Florence Lauderdale Public Library"],
    ["journal.html#florence", "Florence", "Community", "Lauderdale County 1818 1826 1830 1855 Tennessee River UNA University North Alabama downtown Court Street LaGrange College"],
    ["sheffield.html", "Sheffield", "Community", "Colbert County 1885 1904 York Bluff iron music industry nitrate"],
    ["tuscumbia.html", "Tuscumbia", "Community", "Colbert County 1820 1821 1822 1985 Big Spring"],
    ["muscle-shoals.html", "Muscle Shoals", "Community", "Colbert County 1923 George McBride Wilson Dam TVA"],
    ["decatur.html", "Decatur", "Community", "Morgan County Albany New Decatur Fairview 1927 river railroad industrial town 1826 merger historic architecture"],
    ["decatur.html#merger", "A Tale of Two Cities", "Community", "Decatur Albany Fairview consolidation 1923 1924 1927 Alabama Supreme Court State v Nelson Keller Memorial Bridge"],
    ["heritage-maps.html#decatur", "Decatur heritage map", "Maps", "Old State Bank Union Depot Princess Theatre Delano Park Rhodes Ferry"],
    ["red-bay.html", "Red Bay", "Community", "Franklin County Vinson Gum Creek lumber railroad Illinois Central Doodlebugs Main Street Garden Club 1887 1890 1907 1924 1930s"],
    ["architecture.html#hotel-red-bay", "Hotel Red Bay", "Architecture", "Central Hotel Franklin County 1907 1924 Brian Stansberry"],
    ["belgreen.html", "Belgreen", "Community", "Franklin County 1878 county seat"],
    ["belgreen.html#school", "Belgreen School and the school bell", "Community", "Guin 1879 1880 1902 1924 1934 2002 Franklin County"],
    ["sheffield.html#music", "The music of 3614 Jackson Highway", "Sheffield", "1969 1978 Muscle Shoals Sound Studio"],
    ["muscle-shoals.html#music", "The sound that traveled the world", "Muscle Shoals", "music Rick Hall FAME studio 1959 1960 1962"],
    ["tuscumbia.html#ivy-green", "Helen Keller and Ivy Green", "Tuscumbia", "Anne Sullivan 1880 1887"],
    ["tuscumbia.html#railroad", "Railroad pioneers and the Trail of Tears", "Tuscumbia", "Cherokee removal railway 1837 1838"],
    ["journal.html#welcome", "Welcome to our shared history", "Heritage Journal", "founder Kaleb Bray"],
    ["journal.html#landmark", "Pope's Tavern: what a building can teach us", "Heritage Journal", "Florence museum 1845 1968"],
    ["journal.html#railroad", "Before the River Could Be Tamed: North Alabama's Railroad Pioneers", "Heritage Journal", "Tuscumbia Courtland Decatur railway train Cherokee Sherrod Deshler Shackelford 1830 1832 1834 1837 1838"],
    ["journal.html#harrison-fountain", "A Piece of Italy in Florence, Alabama: The Story of Harrison Fountain", "Heritage Journal", "UNA plaza University North Alabama 2002 2016 2019 2020 2021 marble Italian"],
    ["journal.html#sannoner-medical-arts", "A Century on North Court Street: The Sannoner Medical Arts Building", "Heritage Journal", "Florence 1926 1927 1976 2026 steel skeleton steel frame Lloyd Maffett Spanish Revival medical offices historic postcard 409 North Court Street"],
    ["architecture.html#sannoner-medical-arts", "Sannoner Medical Arts Building", "Historic Architecture", "Florence Spanish Revival Lloyd Maffett 1926 postcard Kaleb Bray"],
    ["journal.html#mcfarland-bottoms", "Before McFarland Park Took Shape", "Heritage Journal", "Florence McFarland Bottoms Tennessee River riverfront floodplain TVA park golf course 1967 1972"],
    ["journal.html#florence-from-above", "Florence From Above: A Downtown Aerial View", "Heritage Journal", "photograph courthouse Methodist 1965 1960s Wilson Park"],
    ["people.html#remembering-belgreen", "Remembering Belgreen: The Place That Helped Raise Me", "People", "Kaleb Bray Nanny Papaw Hal Dianna grandmother grandparents Bonnie Manley Guin school graduation 2018 Franklin County"],
    ["florence-from-above.html", "Florence From Above", "Interactive map", "aerial history research photograph downtown 1965 1960s"],
    ["architecture.html", "Historic architecture", "Archives", "gallery photographs buildings houses"],
    ["documents.html", "Photographs and documents", "Archives", "Weeden Heights letters Florence"],
    ["lost-landmarks.html", "Lost landmarks", "Archives", "Baptist University Florence postcard"],
    ["lost-landmarks.html#forks-of-cypress", "The Forks of Cypress", "Lost landmarks", "Florence plantation house 1830 1966"],
    ["documents.html#weeden-1924-march", "The Florence Chamber of Commerce", "Weeden Heights letters", "Florence documents March 21, 1924"],
    ["documents.html#weeden-1924-april", "Florence Real Estate Board", "Weeden Heights letters", "Florence documents April 21, 1924"],
    ["documents.html#weeden-1926-november", "Arthur Lloyd Parks, M.D.", "Weeden Heights letters", "Florence documents November 20, 1926"],
    ["architecture.html#florence", "Florence architecture", "Photographs", "Rogers storefront and downtown Florence First National Bank and Southall Drugs"],
    ["architecture.html#sheffield", "Sheffield architecture", "Photographs", "Bonner House American Legion Hut Reynolds Metal Company plant"],
    ["architecture.html#sheffield-southern-railway-station", "Southern Railway Station", "Sheffield photographs", "railroad train Dale Proctor 1989"],
    ["architecture.html#tuscumbia", "Tuscumbia architecture", "Photographs", "Ivy Green (Helen Keller House) Commercial Row First Presbyterian Church"],
    ["architecture.html#tuscumbia-railway-depot", "Tuscumbia Railway Depot", "Tuscumbia photographs", "railroad train Dale Proctor 1984 1888"],
    ["architecture.html#muscle-shoals", "Muscle Shoals architecture", "Photographs", "Wilson Dam under construction Nitrate Plant construction village U.S. Nitrate Plant No. 2"],
    ["heritage-maps.html#florence-courthouse", "Lauderdale County Courthouse", "Florence map", "1965"],
    ["heritage-maps.html#florence-methodist", "First United Methodist Church", "Florence map", "1924 1822 1964 1965"],
    ["heritage-maps.html#florence-wilson-park", "Wilson Park", "Florence map", "1818 1924 fountain 1973 1974 2026 Woodrow Wilson"],
    ["heritage-maps.html#florence-first-presbyterian", "First Presbyterian Church", "Florence map", "1818 1824"],
    ["heritage-maps.html#florence-first-baptist", "First Baptist Church", "Florence map", "1888 1890 1963"],
    ["heritage-maps.html#florence-trinity-episcopal", "Trinity Episcopal Church", "Florence map", "1894 1836"],
    ["heritage-maps.html#florence-popes-tavern", "Pope's Tavern Museum", "Florence map", "1845 1965 1968"],
    ["heritage-maps.html#florence-federal-building", "Justice John McKinley Federal Building", "Florence map", "1911 1913 post office"],
    ["heritage-maps.html#florence-original-fame", "Original Site of FAME Recording Studio", "Florence map", "1959 music City Drug Store"],
    ["heritage-maps.html#muscle-shoals-wilson-dam", "Wilson Dam", "Muscle Shoals map", "1918 1925 1966"],
    ["heritage-maps.html#muscle-shoals-nitrate-two", "U.S. Nitrate Plant No. 2", "Muscle Shoals map", "1918"],
    ["heritage-maps.html#muscle-shoals-howell-graves", "Howell & Graves School", "Muscle Shoals map", "1927 Harry Frahn"],
    ["heritage-maps.html#muscle-shoals-fame", "FAME Recording Studios", "Muscle Shoals map", "1962 1959 music Rick Hall Avalon Avenue"],
    ["heritage-maps.html#sheffield-village-one", "Nitrate Village No. 1", "Sheffield map", "1918 1984"],
    ["heritage-maps.html#sheffield-nitrate-one", "Nitrate Plant No. 1", "Sheffield map", "1917 1918"],
    ["heritage-maps.html#sheffield-furnace-hill", "Furnace Hill", "Sheffield map", "1880s 1920s iron 1887"],
    ["heritage-maps.html#sheffield-tuscumbia-landing", "Tuscumbia Landing", "Sheffield map", "1838 Trail of Tears Cherokee railway"],
    ["heritage-maps.html#sheffield-sound-studio", "Muscle Shoals Sound Studio", "Sheffield map", "1969 music FAME Hood Johnson Hawkins Beckett 3614 Jackson Highway"],
    ["heritage-maps.html#tuscumbia-big-spring", "Big Spring / Spring Park", "Tuscumbia map", "Chickasaw"],
    ["heritage-maps.html#tuscumbia-ivy-green", "Ivy Green", "Tuscumbia map", "1880 1887 Helen Keller Anne Sullivan"],
    ["heritage-maps.html#tuscumbia-depot", "Tuscumbia Railway Depot", "Tuscumbia map", "1880s railroad train Memphis Charleston 1888"],
    ["heritage-maps.html#tuscumbia-courthouse", "Colbert County Courthouse Square", "Tuscumbia map", "1881 1973"],
    ["heritage-maps.html#belgreen-old-town", "Old Belgreen town and courthouse marker", "Belgreen map", "1878 1890 1879 1934 2022 Jesse Amos Bolton Franklin County fire"],
    ["heritage-maps.html#belgreen-school", "Belgreen High School", "Belgreen map", "1879 1880 1934 1924 bell John R Guin auditorium 1902 2002"],
    ["index.html#editorial", "History belongs to everyone", "Founding editorial", "Kaleb Bray"],
    ["index.html#about", "About the project", "Project", "Northwest Alabama Heritage founder Kaleb Bray contact email"],
    ["index.html#install-app", "Get the web app", "Project", "install phone mobile iphone android"],
    ["policies.html#submissions", "Community Submission Policy", "Policies", "contributors stories rights permissions"],
    ["policies.html#privacy", "Privacy Policy", "Policies", "data cookies"],
    ["policies.html#editorial-standards", "Editorial standards and historical integrity", "Policies", "corrections sources research"]
  ].map(([href, title, category, words]) => {
    const name = fold(title);
    const dates = words.match(/\b[12]\d{3}\b/g) || [];
    const decades = dates.map(year => year.slice(0, 3) + '0s').join(' ');
    return {href, title, category, name, key: fold([title, category, words, decades].join(' '))};
  });

  function search() {
    const query = fold(field.value);
    const terms = query.split(' ');
    const rank = item => item.name === query ? 0 : item.name.startsWith(query) ? 1 :
      item.name.includes(query) ? 2 : terms.every(term => item.name.includes(term)) ? 3 : 4;
    const matches = query ? entries.filter(item => terms.every(term => item.key.includes(term)))
      .sort((a, b) => rank(a) - rank(b)) : entries.slice(0, 7);
    status.textContent = !query ? 'Browse the collection' : !matches.length ?
      'No matches. Try a town, landmark or year.' :
      matches.length + (matches.length === 1 ? ' result' : ' results');
    results.replaceChildren(...matches.map(({href, title, category}) => {
      const link = document.createElement('a');
      const label = document.createElement('small');
      link.href = href;
      label.textContent = category;
      link.append(label, title);
      return link;
    }));
    results.scrollTop = 0;
  }

  trigger.hidden = false;
  trigger.addEventListener('click', () => {
    search();
    dialog.showModal();
    field.focus();
    field.select();
  });
  field.addEventListener('input', search);
  dialog.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (link) {
      if (link.pathname === location.pathname && link.hash === '#timeline') {
        document.getElementById('timeline').open = true;
      }
      dialog.close();
    } else if (event.target === dialog) {
      const r = dialog.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right ||
          event.clientY < r.top || event.clientY > r.bottom) dialog.close();
    }
  });
  dialog.addEventListener('keydown', event => {
    if (event.isComposing || event.ctrlKey || event.altKey || event.metaKey) return;
    const current = event.target;
    if (event.key === 'Escape') {
      event.preventDefault();
      dialog.close();
    } else if (current === field && event.key === 'Enter' && fold(field.value)) {
      event.preventDefault();
      results.firstElementChild?.click();
    } else if ((current === field || results.contains(current)) &&
               (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      event.preventDefault();
      const down = event.key === 'ArrowDown';
      const next = current === field ? (down ? results.firstElementChild : results.lastElementChild) :
        (down ? current.nextElementSibling : current.previousElementSibling);
      (next || field).focus();
    }
  });
})();
