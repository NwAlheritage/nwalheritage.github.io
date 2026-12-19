# Northwest Alabama Heritage Project contributor instructions

## Required regional timeline review

Every time a community, journal article, person or family story, historic landmark, photograph, document, or other historical material is added or substantially updated:

1. Review its documented dates and identify significant historical milestones that belong on the regional timeline.
2. Add new, supported entries in chronological order to the canonical timeline in `journal.html` (the `#timeline` section). Include links to the relevant community, article, archival record, or source. Use approximate dates where the source is approximate; never invent a date or duplicate an existing entry. If there is no supported or regionally relevant date, record no new timeline entry.
3. Synchronize every regional timeline copy on the community pages (currently `muscle-shoals.html`, `sheffield.html`, `tuscumbia.html`, and `belgreen.html`). Use `journal.html#...` rather than same-page anchors when linking from those copies to Journal articles.
4. The mobile app's Timeline reads `journal.html#timeline` dynamically. Confirm new timeline entries and their links appear there as well. After publication, verify the website and mobile app, including that any new community is present in the app's Explore list.

Complete this timeline review as part of the same content update, not as a separate follow-up task.

## Separate editorial collections

Keep the researched historical articles in `journal.html` (The Heritage Journal). Publish first-person memories, interviews, and family histories as contributor stories in `people.html` (The People Who Made Us), using a unique `section.article[id]` and optional `data-town` attribute for each story. Link relevant stories from community pages, but do not include them in the Journal article index. Keep the website navigation and separate People view in the mobile app synchronized, preserve previously shared deep links and saved story IDs, and revisit the regional timeline using the rule above.

## Community heritage maps

Every new community profile must include an interactive landmark map in `heritage-maps.html`, with a clear link from the community page, the app's community reader, and the relevant homepage collection. Review existing community maps whenever new landmarks are documented. Use sourced geographic coordinates, distinguish surviving structures, historic markers, approximate districts and lost sites, link records and sources, and never guess a building's footprint. Preserve the Florence From Above research page and its separate photograph rights/identification restrictions. Apply the required regional timeline review and verify the live maps and app links after publication.

Each landmark should have an accurately identified photograph in `landmark-photos.js` when a publishable photograph is available. Use original or appropriately licensed archival photographs, preserve the photographer's credit, license and source, and label related views or details and approximate dates accurately. If publication rights or identification are uncertain, show a photograph request instead. Never reproduce the Florence reference aerial photograph until its rights are resolved.
