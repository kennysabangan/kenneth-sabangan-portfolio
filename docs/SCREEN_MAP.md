# Screen map

Every route and key state of the portfolio, captured with Playwright against a production build (`npm run build && npm run start`) at 1280×800 and 390×844.

- 16 page URLs: the home page, 14 case studies and the 404 page
- 25 mapped states
- 89 screenshots in [`screen-map/`](screen-map/)

"Fold" is the first viewport. "Full" is the whole page. Overlays are fixed to the viewport, so their fold capture is complete.

## User flow

```mermaid
flowchart TD
  entry([Upwork, Fiverr, search or direct link]) --> home["/ Home"]
  entry --> study["/work/slug Case study"]
  entry --> missing["404 Page not found"]
  missing --> home
  missing --> work

  home --> menu["Mobile menu, below 768px"]
  menu --> work
  menu --> contact
  menu --> form
  home --> work["Work grid"]
  work --> filter["Category filter"]
  filter --> work
  work --> study
  work --> live([Live demo or product site])
  work --> code([GitHub, public repos only])
  home --> contact["Contact section"]

  study --> live
  study --> code
  study --> neighbour["Previous or next case study"]
  neighbour --> study
  study --> work

  home --> form["Inquiry form"]
  study --> form
  contact --> form
  form --> errors["Validation errors"]
  errors --> form
  form --> ready["Brief ready to send"]
  ready --> form
  ready --> mail([Email draft opens])
  ready --> copy([Brief copied])
  contact --> email([Email copied])
  contact --> profiles([Upwork, Fiverr, GitHub, LinkedIn])
```

## Routes and states

| Route or state | Primary action | Desktop 1280×800 | Mobile 390×844 | Status | Defects found and fixed |
| --- | --- | --- | --- | --- | --- |
| `/` All | Start a project | [fold](screen-map/home-desktop-fold.jpg), [full](screen-map/home-desktop-full.jpg) | [fold](screen-map/home-mobile-fold.jpg), [full](screen-map/home-mobile-full.jpg) | FIXED | Scrollbar strip cut hairlines short; card titles and wordmark under 44px on mobile; Code link wrapped to a second row on mobile; intro overstated the products |
| `/` filter: AI & Agents | Live demo | [fold](screen-map/home-filter-ai-agents-desktop-fold.jpg), [full](screen-map/home-filter-ai-agents-desktop-full.jpg) | [fold](screen-map/home-filter-ai-agents-mobile-fold.jpg), [full](screen-map/home-filter-ai-agents-mobile-full.jpg) | FIXED | Same card fixes as `/` |
| `/` filter: SaaS & Internal Tools | Live demo | [fold](screen-map/home-filter-saas-tools-desktop-fold.jpg), [full](screen-map/home-filter-saas-tools-desktop-full.jpg) | [fold](screen-map/home-filter-saas-tools-mobile-fold.jpg), [full](screen-map/home-filter-saas-tools-mobile-full.jpg) | FIXED | Same card fixes as `/` |
| `/` filter: Websites & Funnels | Live demo | [fold](screen-map/home-filter-websites-desktop-fold.jpg), [full](screen-map/home-filter-websites-desktop-full.jpg) | [fold](screen-map/home-filter-websites-mobile-fold.jpg), [full](screen-map/home-filter-websites-mobile-full.jpg) | FIXED | Same card fixes as `/` |
| `/` filter: Products | Visit site | [fold](screen-map/home-filter-products-desktop-fold.jpg), [full](screen-map/home-filter-products-desktop-full.jpg) | [fold](screen-map/home-filter-products-mobile-fold.jpg), [full](screen-map/home-filter-products-mobile-full.jpg) | FIXED | Same card fixes as `/` |
| `/` mobile menu open | Start a project | Not shown at this width | [fold](screen-map/home-menu-open-mobile-fold.jpg) (fills viewport) | FIXED | Close icon squashed to 12px, now 18px |
| Inquiry: default | Review my inquiry | [fold](screen-map/inquiry-default-desktop-fold.jpg) (fills viewport) | [fold](screen-map/inquiry-default-mobile-fold.jpg) (fills viewport) | FIXED | Close icon squashed to 12px, now 18px |
| Inquiry: validation errors | Review my inquiry | [fold](screen-map/inquiry-error-desktop-fold.jpg) (fills viewport) | [fold](screen-map/inquiry-error-mobile-fold.jpg) (fills viewport) | FIXED | Last error message was hidden below the fold on desktop |
| Inquiry: confirmation | Open email draft | [fold](screen-map/inquiry-confirmation-desktop-fold.jpg) (fills viewport) | [fold](screen-map/inquiry-confirmation-mobile-fold.jpg) (fills viewport) | FIXED | Close icon squashed to 12px, now 18px |
| `/#contact` email copied | Copy email | [fold](screen-map/contact-email-copied-desktop-fold.jpg) (fills viewport) | [fold](screen-map/contact-email-copied-mobile-fold.jpg) (fills viewport) | PASS | None |
| `/work/docuflow` | Live demo | [fold](screen-map/work-docuflow-desktop-fold.jpg), [full](screen-map/work-docuflow-desktop-full.jpg) | [fold](screen-map/work-docuflow-mobile-fold.jpg), [full](screen-map/work-docuflow-mobile-full.jpg) | FIXED | Breadcrumb target under 44px, then uneven spacing; tag list mislabelled as Stack |
| `/work/onetaprent` | Visit site | [fold](screen-map/work-onetaprent-desktop-fold.jpg), [full](screen-map/work-onetaprent-desktop-full.jpg) | [fold](screen-map/work-onetaprent-mobile-fold.jpg), [full](screen-map/work-onetaprent-mobile-full.jpg) | FIXED | Breadcrumb target under 44px, then uneven spacing; tag list mislabelled as Stack |
| `/work/orbitra` | Live demo | [fold](screen-map/work-orbitra-desktop-fold.jpg), [full](screen-map/work-orbitra-desktop-full.jpg) | [fold](screen-map/work-orbitra-mobile-fold.jpg), [full](screen-map/work-orbitra-mobile-full.jpg) | FIXED | Breadcrumb target under 44px, then uneven spacing; tag list mislabelled as Stack |
| `/work/flowzap` | Live demo, Code | [fold](screen-map/work-flowzap-desktop-fold.jpg), [full](screen-map/work-flowzap-desktop-full.jpg) | [fold](screen-map/work-flowzap-mobile-fold.jpg), [full](screen-map/work-flowzap-mobile-full.jpg) | FIXED | Breadcrumb target under 44px, then uneven spacing; tag list mislabelled as Stack |
| `/work/clienthub` | Live demo | [fold](screen-map/work-clienthub-desktop-fold.jpg), [full](screen-map/work-clienthub-desktop-full.jpg) | [fold](screen-map/work-clienthub-mobile-fold.jpg), [full](screen-map/work-clienthub-mobile-full.jpg) | FIXED | Breadcrumb target under 44px, then uneven spacing; tag list mislabelled as Stack |
| `/work/halden-support` | Live demo, Code | [fold](screen-map/work-halden-support-desktop-fold.jpg), [full](screen-map/work-halden-support-desktop-full.jpg) | [fold](screen-map/work-halden-support-mobile-fold.jpg), [full](screen-map/work-halden-support-mobile-full.jpg) | FIXED | Breadcrumb target under 44px, then uneven spacing; tag list mislabelled as Stack |
| `/work/leadpulse` | Live demo | [fold](screen-map/work-leadpulse-desktop-fold.jpg), [full](screen-map/work-leadpulse-desktop-full.jpg) | [fold](screen-map/work-leadpulse-mobile-fold.jpg), [full](screen-map/work-leadpulse-mobile-full.jpg) | FIXED | Breadcrumb target under 44px, then uneven spacing; tag list mislabelled as Stack |
| `/work/mcp-playground` | Live demo | [fold](screen-map/work-mcp-playground-desktop-fold.jpg), [full](screen-map/work-mcp-playground-desktop-full.jpg) | [fold](screen-map/work-mcp-playground-mobile-fold.jpg), [full](screen-map/work-mcp-playground-mobile-full.jpg) | FIXED | Breadcrumb target under 44px, then uneven spacing; tag list mislabelled as Stack |
| `/work/reducetax` | Visit site | [fold](screen-map/work-reducetax-desktop-fold.jpg), [full](screen-map/work-reducetax-desktop-full.jpg) | [fold](screen-map/work-reducetax-mobile-fold.jpg), [full](screen-map/work-reducetax-mobile-full.jpg) | FIXED | Breadcrumb target under 44px, then uneven spacing; tag list mislabelled as Stack |
| `/work/vibe-code-rescue` | Live demo | [fold](screen-map/work-vibe-code-rescue-desktop-fold.jpg), [full](screen-map/work-vibe-code-rescue-desktop-full.jpg) | [fold](screen-map/work-vibe-code-rescue-mobile-fold.jpg), [full](screen-map/work-vibe-code-rescue-mobile-full.jpg) | FIXED | Breadcrumb target under 44px, then uneven spacing; tag list mislabelled as Stack |
| `/work/alderway` | Live demo, Code | [fold](screen-map/work-alderway-desktop-fold.jpg), [full](screen-map/work-alderway-desktop-full.jpg) | [fold](screen-map/work-alderway-mobile-fold.jpg), [full](screen-map/work-alderway-mobile-full.jpg) | FIXED | Breadcrumb target under 44px, then uneven spacing; tag list mislabelled as Stack |
| `/work/ferraros-trattoria` | Live demo, Code | [fold](screen-map/work-ferraros-trattoria-desktop-fold.jpg), [full](screen-map/work-ferraros-trattoria-desktop-full.jpg) | [fold](screen-map/work-ferraros-trattoria-mobile-fold.jpg), [full](screen-map/work-ferraros-trattoria-mobile-full.jpg) | FIXED | Breadcrumb target under 44px, then uneven spacing; tag list mislabelled as Stack |
| `/work/shelf-and-shed` | Visit site | [fold](screen-map/work-shelf-and-shed-desktop-fold.jpg), [full](screen-map/work-shelf-and-shed-desktop-full.jpg) | [fold](screen-map/work-shelf-and-shed-mobile-fold.jpg), [full](screen-map/work-shelf-and-shed-mobile-full.jpg) | FIXED | Breadcrumb target under 44px, then uneven spacing; tag list mislabelled as Stack |
| `/work/switchto8` | Visit site | [fold](screen-map/work-switchto8-desktop-fold.jpg), [full](screen-map/work-switchto8-desktop-full.jpg) | [fold](screen-map/work-switchto8-mobile-fold.jpg), [full](screen-map/work-switchto8-mobile-full.jpg) | FIXED | Breadcrumb target under 44px, then uneven spacing; tag list mislabelled as Stack |
| `/non-existent-route` (404) | Go to home page | [fold](screen-map/not-found-desktop-fold.jpg), [full](screen-map/not-found-desktop-full.jpg) | [fold](screen-map/not-found-mobile-fold.jpg), [full](screen-map/not-found-mobile-full.jpg) | FIXED | Wordmark tap target 40px, now 44px |

`/sitemap.xml`, `/robots.txt`, `/icon` and `/opengraph-image` are generated files with no interface. There are no loading states, because every page is static, and no empty filter state, because every category has projects.

## Automated checks

Run on every state at both sizes. The final run had no failures.

- Expected HTTP status: 200 on all pages, 404 on the missing route
- No console errors or warnings, page errors or failed asset requests
- No broken images, after scrolling each page to trigger lazy loading
- No horizontal scroll, and no element past the viewport edge
- No clipped text and no text under 11px
- Text contrast of at least 4.5:1
- Mobile tap targets of at least 44×44px

Interaction checks also passed: filter counts, focus trap, Escape and backdrop close, focus return, focus moving to the first invalid field, project type preselected from a case study, email draft contents, clipboard contents and menu links landing on the right section. The only GitHub links rendered are the profile and the five public repositories.

## Nine-pass review

| Pass | Finding | Result |
| --- | --- | --- |
| Spacing | Breadcrumb gap was uneven after its tap target was enlarged | Fixed |
| Color | White and `#F7F8F9` surfaces, one blue accent, all text at AA | No defects |
| Icons | Menu and close icons were squashed to 12px by a padding conflict | Fixed, 18px |
| Copy | Work intro overstated the products, tags were labelled only as Stack, and some spellings were British | Fixed |
| Typography | Paragraphs ended in single-word lines | Fixed with `text-wrap: pretty` |
| Layout | Reserved scrollbar strip cut borders short, and the Code link wrapped on mobile cards | Fixed |
| Details | Mobile wordmark, card titles and breadcrumb were under 44px, and the last form error was below the fold | Fixed |
| Visuals | First captures of Orbitra, MCP Playground and Vibe-Code Rescue were taken before their data loaded | Recaptured |
| Motion | Filter, menu and form transitions run 180 to 220ms and respect reduced motion | No defects |
