/* Verified landmark photographs. Preserve credit, source, and license on reuse. */
(function(){
'use strict';
const photos = {
"decatur-old-state-bank": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/7/72/Old_State_Bank_Decatur_July_2010_01.jpg",
    "alt": "Greek Revival Old State Bank with columns.",
    "caption": "Old State Bank, July 2010.",
    "credit": "Chris Pruitt, Wikimedia Commons.",
    "source": "https://commons.wikimedia.org/wiki/File:Old_State_Bank_Decatur_July_2010_01.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "decatur-union-depot": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/0/0b/Southern_Railway_Depot_Decatur_July_2010_02.jpg",
    "alt": "Historic railroad depot in Decatur.",
    "caption": "Southern Railway Depot, July 2010.",
    "credit": "Chris Pruitt, Wikimedia Commons.",
    "source": "https://commons.wikimedia.org/wiki/File:Southern_Railway_Depot_Decatur_July_2010_02.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "decatur-princess-theatre": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/3/33/Princess_Theatre_July_2010_01.jpg",
    "alt": "Art Deco facade of the Princess Theatre.",
    "caption": "Princess Theatre, July 2010.",
    "credit": "Chris Pruitt, Wikimedia Commons.",
    "source": "https://commons.wikimedia.org/wiki/File:Princess_Theatre_July_2010_01.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "decatur-delano-park": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/8/86/Delano_Park_Rose_Garden_June_2013.jpg",
    "alt": "Rose garden at Delano Park.",
    "caption": "Related view: Delano Park Rose Garden, June 2013; not the marker itself.",
    "credit": "Chris Pruitt, Wikimedia Commons.",
    "source": "https://commons.wikimedia.org/wiki/File:Delano_Park_Rose_Garden_June_2013.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },

  "florence-medical-arts": {
      "src": "images/sannoner-medical-arts-kaleb-bray.jpeg",
      "alt": "Front elevation of the surviving Medical Arts Building, with cream stucco, a prominent red tile roof, arched windows and an ornate balcony.",
      "caption": "Medical Arts Building, Florence, Alabama, circa spring 2024 (estimated).",
      "credit": "Photograph by Kaleb Bray.",
      "source": "images/sannoner-medical-arts-kaleb-bray.jpeg",
      "license": "Published with the photographer's permission"
  },
  "florence-courthouse": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Lauderdale_County_Courthouse_in_Florence%2C_Alabama.JPG/960px-Lauderdale_County_Courthouse_in_Florence%2C_Alabama.JPG",
    "alt": "Lauderdale County Courthouse, September 3, 2012.",
    "caption": "Lauderdale County Courthouse, September 3, 2012.",
    "credit": "Rudi Weikard, Wikimedia Commons.",
    "source": "https://commons.wikimedia.org/wiki/File:Lauderdale_County_Courthouse_in_Florence%2C_Alabama.JPG",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "florence-methodist": {
    "src": "images/first-united-methodist-florence-kaleb-bray-2025.jpeg",
    "alt": "First United Methodist Church in Florence, Alabama, with its columned brick sanctuary and adjoining educational wing.",
    "caption": "First United Methodist Church in Florence, Alabama, 2025.",
    "credit": "Photograph by Kaleb Bray.",
    "source": "images/first-united-methodist-florence-kaleb-bray-2025.jpeg",
    "license": "Published with the photographer's permission"
  },
  "florence-wilson-park": {
    "src": "images/wilson-park-fountain-kaleb-bray-spring-2026.webp",
    "alt": "Wilson Park fountain operating in spring, with a tree-lined walkway in the foreground and a church steeple in the distance, Florence, Alabama.",
    "caption": "Wilson Park fountain, Florence, Alabama, spring 2026.",
    "credit": "Photograph by Kaleb Bray.",
    "source": "images/wilson-park-fountain-kaleb-bray-spring-2026.webp",
    "license": "Published with the photographer's permission"
  },
  "florence-first-presbyterian": {
    "src": "https://tile.loc.gov/storage-services/service/pnp/highsm/08800/08893v.jpg",
    "alt": "First Presbyterian Church in Florence, photographed in 2010.",
    "caption": "First Presbyterian Church in Florence, photographed in 2010.",
    "credit": "Carol M. Highsmith, 2010. George F. Landegger Collection of Alabama Photographs in Carol M. Highsmith's America, Library of Congress, Prints and Photographs Division.",
    "source": "https://www.loc.gov/item/2010640706/",
    "license": "No known restrictions on publication"
  },
  "florence-first-baptist": {
    "src": "images/first-baptist-church-florence-kaleb-bray-2025.png",
    "alt": "Black-and-white architectural illustration of the present First Baptist Church sanctuary in Florence, including its brick facade, entrances and steeple.",
    "caption": "First Baptist Church, Florence. Original architectural illustration of the current sanctuary, 2025 (not a historical photograph).",
    "credit": "Artwork by Kaleb Bray. Still from the artist's drawing time-lapse.",
    "source": "images/first-baptist-church-florence-kaleb-bray-2025.png",
    "license": "Published with the artist's permission"
  },
  "florence-trinity-episcopal": {
    "src": "images/trinity-episcopal-kaleb-bray-2024.jpeg",
    "alt": "Front entrance and brick bell tower of Trinity Episcopal Church in Florence, Alabama.",
    "caption": "Trinity Episcopal Church in Florence, Alabama, 2024.",
    "credit": "Photograph by Kaleb Bray.",
    "source": "images/trinity-episcopal-kaleb-bray-2024.jpeg",
    "license": "Published with the photographer's permission"
  },
  "florence-federal-building": {
    "src": "https://tile.loc.gov/storage-services/service/pnp/highsm/08700/08702v.jpg",
    "alt": "Florence's historic federal post office, photographed in 2010.",
    "caption": "Florence's historic federal post office, photographed in 2010.",
    "credit": "Carol M. Highsmith, 2010. George F. Landegger Collection of Alabama Photographs in Carol M. Highsmith's America, Library of Congress, Prints and Photographs Division.",
    "source": "https://www.loc.gov/item/2010640515/",
    "license": "No known restrictions on publication"
  },
  "muscle-shoals-wilson-dam": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Book79img13_-_USACE-p15141coll5-3581.jpeg/1280px-Book79img13_-_USACE-p15141coll5-3581.jpeg",
    "alt": "Wilson Dam under construction in 1919.",
    "caption": "Wilson Dam construction site, 1919.",
    "credit": "U.S. Army Corps of Engineers, Photograph Book 79, image 13.",
    "source": "https://usace.contentdm.oclc.org/digital/collection/p15141coll5/id/3581",
    "license": "Public domain"
  },
  "muscle-shoals-nitrate-two": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/VIEW_LOOKING_S.E._AT_THE_LIME-NITROGEN_OVEN_BUILDING._MAY_29%2C_1919._-_United_States_Nitrate_Plant_No._2%2C_Reservation_Road%2C_Muscle_Shoals%2C_Muscle_Shoals%2C_Colbert_County%2C_AL_HAER_ALA%2C17-MUSHO%2C1-50.tif/lossy-page1-1280px-thumbnail.tif.jpg",
    "alt": "Lime-nitrogen oven building at U.S. Nitrate Plant No. 2.",
    "caption": "Lime-nitrogen oven building at Nitrate Plant No. 2, May 29, 1919.",
    "credit": "Photographer unknown; University of North Alabama Collier Library Archives; Historic American Engineering Record, Library of Congress, HAER AL-46, photo 50.",
    "source": "https://www.loc.gov/resource/hhh.al1051.photos/?sp=50",
    "license": "Public domain (Wikimedia Commons)"
  },
  "muscle-shoals-howell-graves": {
    "src": "images/howell-graves-school-kaleb-bray-2026.png",
    "alt": "Black-and-white architectural drawing of Howell & Graves School, showing its brick exterior, central entrance, and flagpole.",
    "caption": "Howell & Graves School, Muscle Shoals. Original illustration, 2026 (not a historical photograph).",
    "credit": "Artwork by Kaleb Bray. Still from the artist's drawing time-lapse.",
    "source": "images/howell-graves-school-kaleb-bray-2026.png",
    "license": "Published with the artist's permission"
  },
  "muscle-shoals-fame": {
    "src": "https://tile.loc.gov/storage-services/service/pnp/highsm/08700/08721v.jpg",
    "alt": "FAME Recording Studios, Muscle Shoals, photographed in 2010.",
    "caption": "FAME Recording Studios, Muscle Shoals, photographed in 2010.",
    "credit": "Carol M. Highsmith, 2010. George F. Landegger Collection of Alabama Photographs in Carol M. Highsmith's America, Library of Congress, Prints and Photographs Division.",
    "source": "https://www.loc.gov/item/2010640534/",
    "license": "No known restrictions on publication"
  },
  "sheffield-village-one": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Nitrate_Village_No._1_village_school_Apr_2017.jpg/960px-Nitrate_Village_No._1_village_school_Apr_2017.jpg",
    "alt": "The village school in the Nitrate Village No. 1 Historic District, April 14, 2017.",
    "caption": "The village school in the Nitrate Village No. 1 Historic District, April 14, 2017.",
    "credit": "Spyder Monkey, Wikimedia Commons.",
    "source": "https://commons.wikimedia.org/wiki/File:Nitrate_Village_No._1_village_school_Apr_2017.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "sheffield-tuscumbia-landing": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/A_view_of_the_Tennessee_River_at_Tuscumbia_Landing_near_Sheffield%2C_Alabama_(7a963e4f-d750-433c-9ded-faf937e77bec).JPG/960px-A_view_of_the_Tennessee_River_at_Tuscumbia_Landing_near_Sheffield%2C_Alabama_(7a963e4f-d750-433c-9ded-faf937e77bec).JPG",
    "alt": "The Tennessee River at Tuscumbia Landing, July 18, 2011.",
    "caption": "The Tennessee River at Tuscumbia Landing, July 18, 2011.",
    "credit": "National Park Service, National Trails Office.",
    "source": "https://commons.wikimedia.org/wiki/File:A_view_of_the_Tennessee_River_at_Tuscumbia_Landing_near_Sheffield%2C_Alabama_(7a963e4f-d750-433c-9ded-faf937e77bec).JPG",
    "license": "Public domain"
  },
  "sheffield-sound-studio": {
    "src": "https://tile.loc.gov/storage-services/service/pnp/highsm/08700/08725v.jpg",
    "alt": "Muscle Shoals Sound Studio in Sheffield, photographed in 2010.",
    "caption": "Muscle Shoals Sound Studio in Sheffield, photographed in 2010.",
    "credit": "Carol M. Highsmith, 2010. George F. Landegger Collection of Alabama Photographs in Carol M. Highsmith's America, Library of Congress, Prints and Photographs Division.",
    "source": "https://www.loc.gov/item/2010640538/",
    "license": "No known restrictions on publication"
  },
  "tuscumbia-big-spring": {
    "src": "https://tile.loc.gov/storage-services/service/pnp/highsm/09400/09439v.jpg",
    "alt": "Historic WPA-built bridge in Spring Park, photographed in 2010. A related view within the park.",
    "caption": "Historic WPA-built bridge in Spring Park, photographed in 2010. A related view within the park.",
    "credit": "Carol M. Highsmith, 2010. George F. Landegger Collection of Alabama Photographs in Carol M. Highsmith's America, Library of Congress, Prints and Photographs Division.",
    "source": "https://www.loc.gov/item/2010641252/",
    "license": "No known restrictions on publication"
  },
  "tuscumbia-ivy-green": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Historic_American_Buildings_Survey_W._N._Manning%2C_Photographer%2C_Feb._2%2C_1934._FRONT_VIEW._-_Helen_Keller_House%2C_300_West_North_Commons%2C_Tuscumbia%2C_Colbert_County%2C_AL_HABS_ALA%2C17-TUSM%2C4-1.tif/lossy-page1-1280px-thumbnail.tif.jpg",
    "alt": "Historic front view of Ivy Green.",
    "caption": "Ivy Green, February 2, 1934.",
    "credit": "W. N. Manning, Historic American Buildings Survey; Library of Congress, HABS AL-317.",
    "source": "https://www.loc.gov/item/al0093/",
    "license": "Public domain"
  },
  "tuscumbia-depot": {
    "src": "images/tuscumbia-depot-dale-proctor-1984.webp",
    "alt": "Historic Tuscumbia Railway Depot in 1984.",
    "caption": "Tuscumbia Railway Depot, April 30, 1984.",
    "credit": "Photograph by Dale Proctor.",
    "source": "architecture.html#tuscumbia-railway-depot",
    "license": "Published with the photographer's permission"
  },
  "tuscumbia-courthouse": {
    "src": "https://tile.loc.gov/storage-services/service/pnp/highsm/08400/08439v.jpg",
    "alt": "Detail of the Colbert County Courthouse dome, photographed in 2010.",
    "caption": "Detail of the Colbert County Courthouse dome, photographed in 2010.",
    "credit": "Carol M. Highsmith, 2010. George F. Landegger Collection of Alabama Photographs in Carol M. Highsmith's America, Library of Congress, Prints and Photographs Division.",
    "source": "https://www.loc.gov/item/2010640252/",
    "license": "No known restrictions on publication"
  },
  "belgreen-old-town": {
    "src": "images/belgreen-historical-marker-kaleb-bray.jpeg",
    "alt": "Alabama Historical Commission Town of Belgreen historical marker describing the former Franklin County seat.",
    "caption": "Town of Belgreen historical marker, erected in 2022. Photograph date not recorded.",
    "credit": "Photograph by Kaleb Bray.",
    "source": "images/belgreen-historical-marker-kaleb-bray.jpeg",
    "license": "Published with the photographer's permission"
  },
  "belgreen-school": {
    "src": "images/belgreen-graduation-bray-2018.jpg",
    "alt": "Kaleb Bray with Dianna and Hal Bray outside the John R. Guin Memorial Auditorium.",
    "caption": "Kaleb Bray with Nanny and Papaw outside the John R. Guin Memorial Auditorium, May 24, 2018. Related personal photograph.",
    "credit": "Kaleb Bray's personal collection.",
    "source": "people.html#remembering-belgreen",
    "license": "Shared with permission"
  }
};
function link(label,href){const a=document.createElement('a');a.textContent=label;a.href=href;return a;}
window.renderHeritageLandmarkPhoto=function(id,title){
 const entry=photos[id];
 if(!entry){const block=document.createElement('div');block.className='landmark-photo-request';const t=document.createElement('strong');t.textContent='Photograph sought';const p=document.createElement('p');p.textContent='We are looking for an image of this landmark that we have permission to publish. ';p.append(link('Contribute a photograph','mailto:northwestalabamaheritage@gmail.com?subject='+encodeURIComponent('Landmark photograph: '+title)));block.append(t,p);return block;}
 const figure=document.createElement('figure');figure.className='landmark-photo';
 const a=link('',entry.source);a.className='landmark-photo-image';a.setAttribute('aria-label','View source image: '+entry.alt);
 const img=document.createElement('img');img.alt=entry.alt;img.decoding='async';img.referrerPolicy='no-referrer';img.src=entry.src;
 img.addEventListener('error',()=>{a.replaceChildren(document.createTextNode('Image unavailable right now. View the source record.'));a.classList.add('photo-unavailable');},{once:true});
 a.append(img);const caption=document.createElement('figcaption');const titleText=document.createElement('strong');titleText.textContent=entry.caption;const credit=document.createElement('span');credit.textContent=entry.credit;const rights=document.createElement('span');if(entry.licenseUrl)rights.append(link(entry.license,entry.licenseUrl));else rights.textContent=entry.license;rights.append(document.createTextNode(' | '),link('Source record',entry.source));caption.append(titleText,credit,rights);figure.append(a,caption);return figure;
};
})();
