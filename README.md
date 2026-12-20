# Lady G Bookkeeping (client site)

New version of the Lady G Bookkeeping site (Las Cruces, NM), replacing their GoDaddy page at ladygbookkeeping.com.
This is also the starting template for future tax and accounting clients.
Plain HTML, CSS and vanilla JS. No build step: open `index.html` in a browser.

## Pages
| File | Sections |
| --- | --- |
| `index.html` | Hero (with mobile tax card), quick info (phone, office, hours), services preview, why us, how it works, mobile tax band, call to action |
| `services.html` | Six detailed services, pricing note |
| `about.html` | Owner story, values, service area |
| `resources.html` | Document checklists (personal, business), 2027 tax deadlines, IRS / NM links, FAQ |
| `contact.html` | Office, phone, email, hours (today highlighted), map, free consultation request form |

Nav, mobile menu, call to action, footer and the phone call bar are copied identically on every page.

## Phone layout
On screens 640px and narrower the site is condensed: the top bar, hero info card, footer page links and map are hidden; service cards become one-line tappable rows; document checklists start collapsed; a fixed bottom bar offers Call and Book. The burger menu (from 1024px down) is full-screen on phones, closes with Escape or by tapping outside, and shows the phone number and address.

## Taken from the current site (confirmed)
- Name: Lady G Bookkeeping
- Address: 1345 E Idaho Ave, Las Cruces, NM 88001
- Phone: (575) 805-9993
- "Your trusted bookkeeping partner", "At Lady G Bookkeeping, we specialize in providing expert tax services tailored to your unique needs.", "Moments of financial clarity and support", "We now offer mobile tax services."
- Open 9:00 am to 7:00 pm (only shown for "today"; weekly schedule unknown)
- Contact form with file attachments

## Review mode
Add `?review` to any page URL (e.g. `index.html?review`) to outline every guessed detail in red.
Guessed content carries a `data-placeholder` attribute; remove it once the client confirms it.

## Placeholders to confirm with the client
- Weekly hours (assumed Mon to Fri 9 to 7, Saturday by appointment, Sunday closed)
- Email address (`info@ladygbookkeeping.com` is a guess)
- Service list: only mobile tax services and "tax services" are confirmed. Individual, business, bookkeeping, payroll and IRS notice help are guesses
- Owner name, photo, story, years of experience, credentials (PTIN, AFSP, EA, ProAdvisor)
- Free consultation and its 30-minute length
- Pricing approach (quote at consultation)
- Service area towns and how far the mobile service travels
- FAQ answers marked as placeholders
- Brand colors and logo (plum and gold, "LG" mark are placeholders)
- Consultation form endpoint: replace `YOUR_FORM_ID` in `contact.html` with a Formspree form id. Until then the form shows a "please call" message. File uploads need a paid Formspree plan, or remove the attachment field.
- Online booking: the old site has a GoDaddy bookings page. Decide whether to link a booking tool (Calendly, Square, etc.) or keep the request form.

## Reusing as a template for the next accounting client
1. Copy this folder and rename it `client-name-site`.
2. Change the tokens at the top of `style.css` (`--color-*`, `--font-main`) and swap `assets/logo.svg`, `favicon.svg`, `og-image.svg`.
3. Find and replace the business name, phone, address and email across all five pages.
4. Edit the services (cards on `index.html`, rows on `services.html`, options in the contact form).
5. Update the deadlines on `resources.html` every year, and the state-specific links and filings (New Mexico here).
6. Swap content section by section, removing `data-placeholder` as each item is confirmed.
