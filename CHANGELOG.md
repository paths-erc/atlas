# Changelog

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [3.4.0] - 2026-12-01
### Added
- Authors: the `authors.bibale` id is shown as a link to Bibale
  (`https://bibale.irht.cnrs.fr/{id}`) in the External links panel, opening in a new tab

## [3.3.0] - 2026-11-27
### Changed
- BraDypUS >= 5.30: images are addressed by the file `uuid` (`/{app}/api/file/{preset}/{uuid}.webp`);
  the integer id and `projects/{app}/files/…` no longer work. The original is never requested
  (it is not sent to anonymous visitors): cards use the `card` preset (fallback `thumb`), the
  full-size view the new `full` preset (fallback `card`). **Before deploying**, in the BraDypUS
  app settings create the preset `full` (WebP, ~2000 px, fit inside, public) and check that
  `card` and `thumb` are public; files are shown only when marked public.

## [3.2.1] - 2026-11-17
### Changed
- Advanced search: when the field list cannot be loaded (e.g. API error) an explicit
  message is shown instead of an empty form

## [3.2.0] - 2026-11-07
### Fixed
- Attached images were missing from record cards: images are now WebP and the file
  filter only knew jpg/png/gif/tif. Files flagged `is_image` by the API are shown

### Added
- Image preset (BraDypUS >= 5.18): record cards request the `card` preset
  (`/{app}/api/file/card/{id}.webp`), falling back to the original when it does not exist.
  Define it in the BraDypUS app settings (Images): WebP, ~800 px wide, fit *inside*.
  The modal keeps showing the original file
- File attribution (BraDypUS >= 5.18) is shown under the image caption
- Attached images are loaded lazily

### Changed
- Build tooling: Create React App replaced by Vite (`npm start` / `npm run build` unchanged;
  `REACT_APP_*` variable names unchanged). Dev dependencies drop from ~1200 to ~15 packages
- Dependencies updated, security advisories (dompurify, follow-redirects, qs, yaml) fixed
- CI builds with Node 22
- Record links and backlinks open a "linked" search (`/search/{tb}?filter=<json>&from=tb:id`):
  the API filter travels in the URL as is, the search form is hidden and replaced by a
  banner ("Records linked to paths.places.53" + "New search"), results come first.
  Previously a backlink with N ids produced N form rows (and an unbounded URL)
- Old backlink URLs (one `id _eq` row per id, joined by OR) are recognised and shown the same way
- Advanced search: the form collapses behind a "Search with N conditions" bar when
  there are more than 5 conditions or a condition on a field the selector cannot show
- Blank members of `_in` lists (emitted by BraDypUS) are dropped from the filter

## [3.1.1] - 2026-10-15
### Changed
- Value autocomplete in advanced search is filtered server-side (`q`/`limit`
  parameters of `/search/{tb}/values`, BraDypUS release with value filtering)

### Fixed
- Advanced search with a value picked from the autocomplete of a multi-line field
  (e.g. `manuscripts.gennotes`): the value was lost when clicking Search, the first
  click on Search was swallowed by the autocomplete menu and a loader flashed after
  the selection
- Search values containing line breaks, `&`, `#`, `+` or `%` were sent to the API
  unencoded and matched nothing: query-string values are now encoded
- Long values in the autocomplete menu are truncated (full text in the tooltip)

## [3.1.0] - 2026-10-15
### Added
- Users can choose which fields are shown in the result cards: a cog button opens
  the selector, the choice is saved per table in the browser (uses the API
  `columns` parameter)
- Coptic text embedded in other-language fields (e.g. `manuscripts.gennotes`) is
  rendered in Antinoou per character, via an `unicode-range` font face, without
  marking up the database

### Fixed
- Autocomplete in advanced search returned "No matches found" for integer fields
  (e.g. CLM ID): the values returned by the API are now converted to strings

## [3.0.0] - 2026-10-15
### Changed
- **Breaking:** the frontend now uses the BraDypUS v5 API (v5.9.0, app-scoped
  `/{app}/api/…` URLs, read-only API key injected at build time from the
  `REACT_APP_API_KEY` repository secret)
- Dependencies updated: React 17→19, react-router 5→7, react-leaflet 2→5,
  reactstrap 8→9 and Bootstrap 4→5; unused and deprecated dependencies removed
  (`gh-pages`, `react-scroll-up`, `react-nl2br`, `react-leaflet-sidebarv2`, chart.js)
- Code splitting with `React.lazy`, an error boundary around the whole app,
  highlighted active navigation item
- Deploy is automatic: GitHub Actions builds and publishes every push to `master`
  to GitHub Pages, after a `npm audit` gate on runtime dependencies
- Map: custom sidebar, the map no longer locks at minimum zoom when initialised
  hidden, popups show the toponym instead of `undefined`, the saved query
  `all_ms_places` and the "Filter active" button state are consistent with the
  displayed data
- Untrusted HTML is escaped/sanitized in popups and text previews; colophon name
  links fixed

### Removed
- Charts feature and chart.js dependencies

## [2.7.8] - 2026-09-04
### Changed
- Updated project descriptions (home and mission statement) and the update date of
  works without Clavis
- Typo fixes

## [2.7.7] - 2025-12-11
### Changed
- Removed saved query manuscripts.wandering_ms

## [2.7.6] - 2025-12-02
### Changed
- Updated saved query manuscripts.wandering_ms

## [2.7.5] - 2025-07-25
### Changed
- Remove caniuse-lite dependency from package-lock.json
- Fix typos and improve clarity in IntroMd.md

## [2.7.4] - 2025-07-10
### Changed
- Updated link to Bradypus API docs

## [2.7.3] - 2025-05-15
### Changed
- Updated homepage text

## [2.7.2] - 2025-01-05
### Changed
- Refactored ColophonText

## [2.7.1] - 2025-01-05
### Changed
- Fixed bug with missing ref attribute

## [2.7.0] - 2024-12-02
### Changed
- Colophons can have multiple `p` tags, each being considered separately

## [2.6.0] - 2024-09-06
### Changed
- Added Esri Satellete basemap

## [2.5.2] - 2024-09-06
### Changed
- Removed Latest from home page

## [2.5.0] - 2024-03-04
### Changed
- Updated Coptic Scriptorium data source

## [2.4.0] - 2024-02-21
### Changed
- Updated Coptic Scriptorium data source
- no https for paths.uniroma1.it

## [2.4.0] - 2023-09-16
### Changed
- GeoJSON files are loaded locally: dropped support for remote xyz.paths-erc.eu server

## [2.3.1] - 2023-07-04
### Changed
- Removed support for Google Maps and AWMC

## [2.3.0] - 2023-07-01
### Changed
- Added links to Coptic Scriptorium

## [2.2.6] - 2022-07-07
### Fixes
- Updated list of TODOs/DONEs

- Updated list of Works without clavis
## [2.2.5] - 2022-06-07
### Fixes
- Updated list of Works without clavis

## [2.2.4] - 2022-05-16
### Fixes
- Added new saved query for colophons
- Bug fixed: restored superscripts in MD

## [2.2.3] - 2022-04-21
### Fixes
- Updated presentation text about titles

## [2.2.2] - 2022-03-24
### Fixes
- Updated presentation text about colophons

- Updated latest results
## [2.2.1] - 2022-01-31
### Fixes
- Updated latest results

## [2.2.1] - 2022-01-31
### Fixes
- Updated presentantion content

## [2.2.0] - 2022-01-27
### Fixes
- Updated presentantion content

### Changed
- Updated ReactMarkdown


## [2.1.1] - 2021-11-02
### Fixes
- Fixed issue with manuscript template returning error

## [2.1.0] - 2021-10-29
### Changed
- Added new manuscript fields for Bindings
- Updated @fortawesome/fontawesome-free from v5.15.1 to v5.15.4
- Updated @fortawesome/fontawesome-svg-core from v1.2.32 to v1.2.36
- Updated @fortawesome/free-brands-svg-icons from v5.15.1 to v5.15.4
- Updated @fortawesome/free-solid-svg-icons from v5.15.1 to v5.15.4
- Updated @fortawesome/react-fontawesome from v0.1.14 to v0.1.16
- Updated axios from v0.21.1 to v0.24.0
- Updated detect-browser from v5.2.0 to v5.2.1
- Updated gh-pages from v3.1.0 to v3.2.3
- Updated object-hash from v2.1.1 to v2.2.0
- Updated qs from v6.9.4 to v6.10.1
- Updated react-nl2br from v1.0.1 to v1.0.2
- Updated reactstrap from v8.8.1 to v8.10.1
- Updated react-select from v3.1.1 to v3.2.0
- Updated react-copy-to-clipboard from v5.0.2 to v5.0.4
- Updated react-bootstrap-typeahead from v5.1.4 to v5.2.1

## [2.0.8] - 2021-09-29
### Fixed
- Typo fix in search queries

## [2.0.7] - 2021-09-21
### Fixed
- Fix of litperiods in Saved Queries of Works sesction

## [2.0.6] - 2021-00-13
### Fixed
- Fixed type in saved queries

## [2.0.5] - 2021-07-16
### Fixed
- Changed color of latest news

## [2.0.4] - 2021-04-14
### Fixed
- Fixed issue id_link and table_link being printed

## [2.0.3] - 2021-04-14
### Fixed
- Fixed issue id_link and table_link being printed

## [2.0.2] - 2021-04-14
### Fixed
- Fixed issue id_link and table_link being printed

## [2.0.1] - 2021-04-09
### Fixed
- Fixed issue with bibliographic records showing id not label for `short` field

## [2.0.0] - 2021-04-05
### Added
- Added CHANGELOG.md

### Changed
- Database and saved queries use BDUS4 API and ShortSQL
- PluginShelfmarks changed to meet BDUS4 API data structure
- UserLinks changed to meet BDUS4 API data structure
- SearchEncoded replaced by SearchShortSQL

### Removed
- Removed, for security reasons, SqlModal from UI

### Fixed
- Fixed issue with tot_ms set to string 0
- Fixed issue with limit with all_ms_places



## [1.27.7] - 2021-01-21

### Changed
- Updated list of manuscripts without clavis
- Updated list of manuscripts in graves


## [1.27.6] - 2021-01-11

### Changed
- Imperium is default map on atlas
- Upgraded react, react-dom, react-scripts (MAJOR)
- Upgraded react-nl2br (MAJOR)
- Upgraded react-markdown (MAJOR)
- Dependencies updates (MINOR)
- Minor upgrades

### Removed
- Removed support for yarn, replaced by npm


## [1.27.5] - 2020-10-18

### Changed
- Dependency updates
- Whitelisted persons columns

### Fixed
- Minor typo fixes


## [1.27.4] - 2020-10-04

### Changed
- Tiles moved to GARR swift


## [1.27.3] - 2020-09-09

### Changed
- Many dependencies updated


## [1.27.2] - 2020-09-09

### Changed
- Many dependencies updated
- Database uses current version (not dev)
- Description updates

### Fixed
- Typo fixes


## [1.27.1] - 2020-07-14

### Changed
- Updated bibliography


### Fixed
- Typo fixes
- Fixed wrong URLs


## [1.23.0] - 2020-06-30

### Added
- Added scroll to top icon

### Fixed
- Solved issue ericgio/react-bootstrap-typeahead#561


## [1.22.0] - 2020-06-23

### Changed
- Again ValueInput!
- Merge branch 'master' of https://github.com/paths-erc/atlas
- Merge branch 'master' of https://github.com/paths-erc/atlas
- Merge pull request #3 from paths-erc/dependabot/npm_and_yarn/websocke…
- Updated gh-pages
- Updated react-ga
- Updated react-bootstrap-typeahead
- Updated fortawesome/fontawesome
- Updated detect-browser
- Updated websocket-extensions from 0.1.3 to 0.1.4

### Fixed
- Solved issue ericgio/react-bootstrap-typeahead#561

## [1.21.1] - 2020-06-23

### Changed
- Places text updated


## [1.21.0] - 2020-05-31

### Changed
- Upgraded detect-browser
- Updated qs
- Updated react-bootstrap-typeahead
- Updated react-leaflet
- Updated react-router-dom


## [1.20.45 - 2020-05-06
## [1.20.4] - 2020-04-21
## [1.20.3] - 2020-04-14
## [1.20.2] - 2020-04-08
## [1.20.1] - 2020-04-07
## [1.20.0] - 2020-04-07
## [1.19.0] - 2020-04-06
## [1.18.4] - 2020-04-06
## [1.18.3] - 2020-04-02
## [1.18.2] - 2020-04-02
## [1.18.1] - 2020-04-02
## [1.18.0] - 2020-04-02
## [1.17.5] - 2020-04-02
## [1.17.4] - 2020-03-24
## [1.17.3] - 2020-03-21
## [1.17.2] - 2020-03-14
## [1.17.1] - 2020-03-14
## [1.17.0] - 2020-03-14
## [1.16.6] - 2020-03-10
## [1.16.5] - 2020-03-01
## [1.16.4] - 2020-02-20
## [1.16.3] - 2020-02-19
## [1.16.2] - 2020-02-18
## [1.16.1] - 2020-01-31
## [1.16.0] - 2020-01-28
## [1.15.9] - 2020-01-28
## [1.15.8] - 2020-01-28
## [1.15.7] - 2020-01-28
## [1.15.6] - 2020-01-27
## [1.15.5] - 2020-01-18
## [1.15.4] - 2020-01-06
## [1.15.3] - 2019-12-17
## [1.15.2] - 2019-12-13
## [1.15.1] - 2019-12-10
## [1.15.0] - 2019-12-10
## [1.14.0] - 2019-12-09
## [1.13.3] - 2019-12-09
## [1.13.2] - 2019-11-26
## [1.13.1] - 2019-11-25
## [1.13.0] - 2019-11-20
## [1.12.4] - 2019-11-19
## [1.12.3] - 2019-11-19
## [1.12.2] - 2019-11-19
## [1.12.1] - 2019-11-05
## [1.12.0] - 2019-11-05
## [1.11.0] - 2019-11-05
## [1.10.5] - 2019-11-04
## [1.10.4] - 2019-10-29
## [1.10.3] - 2019-10-24
## [1.10.2] - 2019-10-23
## [1.10.1] - 2019-10-23
## [1.10.0] - 2019-10-21
## [1.9.0] - 2019-10-12
## [1.8.4] - 2019-09-24
## [1.8.3] - 2019-09-17
## [1.8.2] - 2019-09-10
## [1.8.1] - 2019-09-09
## [1.8.0] - 2019-09-09
## [1.7.1] - 2019-09-09
## [1.7.0] - 2019-09-06
## [1.6.2] - 2019-09-02
## [1.6.1] - 2019-08-14
## [1.6.0] - 2019-08-06
## [1.5.0] - 2019-08-02
## [1.4.4] - 2019-08-02
## [1.4.3] - 2019-07-02
## [1.4.2] - 2019-07-01
## [1.4.1] - 2019-06-11
## [1.3.0] - 2019-06-08
## [1.2.5] - 2019-06-04
## [1.2.4] - 2019-05-27
## [1.2.3] - 2019-05-14
## [1.2.2] - 2019-05-07
## [1.2.1] - 2019-05-02
## [1.2.0] - 2019-05-02
## [1.1.1] - 2019-04-09
## [1.1.0] - 2019-04-06
## [1.0.3] - 2019-04-06
## [1.0.2] - 2019-03-31
## [1.0.1] - 2019-03-28
## [1.0.0] - 2019-03-28
## [1.0.0-rc.1.45] - 2019-03-28
## [1.0.0-rc.1.44] - 2019-03-19
## [1.0.0-rc.1.43] - 2019-03-19
## [1.0.0-rc.1.42] - 2019-03-11
## [1.0.0-rc.1.41] - 2019-03-05
## [1.0.0-rc.1.40] - 2019-03-05
## [1.0.0-rc.1.39] - 2019-02-28
## [1.0.0-rc.1.38] - 2019-02-21
## [1.0.0-rc.1.37] - 2019-02-20
## [1.0.0-rc.1.36] - 2019-02-20
## [1.0.0-rc.1.35] - 2019-02-19
## [1.0.0-rc.1.34] - 2019-02-19
## [1.0.0-rc.1.33] - 2019-02-19
## [1.0.0-rc.1.32] - 2019-02-19
## [1.0.0-rc.1.30] - 2019-02-19
## [1.0.0-rc.1.29] - 2019-02-19
## [1.0.0-rc.1.28] - 2019-02-19
## [1.0.0-rc.1.27] - 2019-02-19
## [1.0.0-rc.1.26] - 2019-02-18
## [1.0.0-rc.1.25] - 2019-02-13
## [1.0.0-rc.1.24] - 2019-02-11
## [1.0.0-rc.1.23] - 2019-02-10
## [1.0.0-rc.1.22] - 2019-02-05
## [1.0.0-rc.1.20] - 2019-02-01
## [1.0.0-rc.1.19] - 2019-01-31
## [1.0.0-rc.1.18] - 2019-01-31
## [1.0.0-rc.1.17] - 2019-01-30
## [1.0.0-rc.1.16] - 2019-01-30
## [1.0.0-rc.1.15] - 2019-01-30
## [1.0.0-rc.1.14] - 2019-01-30
## [1.0.0-rc.1.13] - 2019-01-29
## [1.0.0-rc.1.12] - 2019-01-29
## [1.0.0-rc.1.11] - 2019-01-28
## [1.0.0-rc.1.10] - 2019-01-27
## [1.0.0-rc.1.9] - 2019-01-25
## [1.0.0-rc.1.8] - 2019-01-24
## [1.0.0-rc.1.7] - 2019-01-23
## [1.0.0-rc.1.6] - 2019-01-23
## [1.0.0-rc.1.5] - 2019-01-23
## [1.0.0-rc.1.3] - 2019-01-22
## [1.0.0-rc.1.2] - 2019-01-22
## [1.0.0-rc.1.1] - 2019-01-20
## [1.0.0-rc.1] - 2019-01-11
## [0.0.1] - 2018-08-23