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
