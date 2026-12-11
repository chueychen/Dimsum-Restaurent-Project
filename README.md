# Dim Sum Family

Dim Sum Family is a single-page React application for a fictional Cantonese dim sum restaurant in Washington, DC. Visitors can browse and search the full menu, learn about the "Big Four" of dim sum, reserve a table, and find opening hours, directions, and parking information.

The app is built with Vite and React. It uses hash-based deeplinking without a routing library, so every page has its own URL, works with the browser's back and forward buttons, and can be bookmarked or shared.

Created by Chaoyi Chen for Northeastern University INFO6150 Web Design and User Experience Engineering.

## Live Site

https://chueychen.github.io/dimsum-restaurant-project/

## Running the Project

```
npm install
npm run dev
```

To create and preview a production build:

```
npm run build
npx serve dist
```

## Pages

| Page | URL hash | Content |
|---|---|---|
| Home | `#home` | Hero with a reservation call to action, highlights, and three guest favorites |
| Our Menu | `#menu` | All 28 dishes with search and category filtering |
| The Big Four | `#big-four` | The history and stories behind har gow, siu mai, char siu bao, and egg tarts |
| Visit Us | `#visit` | Opening hours, location, and parking in tabs |
| Reserve | `#reserve` | Reservation form, the reservations you have made, and an FAQ |

Any other hash, or no hash at all, shows the Home page.

## Optional Features

1. **Skiplink** – Every page. Press Tab when the page loads to reveal "Skip to main content", which moves focus to the main content.
2. **Hamburger menu** – Header, on screens narrower than 60rem. The Menu button uses `aria-expanded` and `aria-controls`, and the menu closes after a link is chosen.
3. **Adaptive menu** – Header. The navigation changes from a hamburger menu on narrow screens to a horizontal row of links on wide screens.
4. **Dialog modal** – Reserve page. A `<dialog>` confirms each successful reservation and can be closed with the × button, the Close button, or the Escape key.
5. **One-column form** – Reserve page. All fields of the reservation form are in a single column.
6. **JavaScript-validated fields** – Reserve page. Name, email, phone, party size, date, and time are checked when a field loses focus and when the form is submitted. Errors are shown in text, marked with `aria-invalid`, and focus moves to the first field with an error.
7. **Collected data shown until page reload** – Each reservation made on the Reserve page appears under "Your Reservations" on both the Reserve page and the Home page. The list stays while moving between pages and is cleared when the page is reloaded.
8. **Accordion with ARIA** – Reserve page. Five FAQ questions open and close with buttons that use `aria-expanded` and `aria-controls`.
9. **Sticky navigation** – Header. The header uses `position: sticky` and stays at the top of the screen while scrolling.
10. **Alternating rows with nth-child** – Visit Us page, Hours tab: table rows alternate background colors. The Big Four page also uses `nth-child(even)` to alternate card colors and image sides.
11. **Tabs with ARIA** – Visit Us page. Hours, Location, and Parking tabs use `tablist`, `tab`, and `tabpanel` roles, `aria-selected`, and arrow key, Home, and End key navigation.
12. **Filtering** – Our Menu page. Category radio buttons filter the dishes by Steamed, Buns, Congee and Noodles, Fried, or Desserts.
13. **Search** – Our Menu page. A search field filters dishes by name and works together with the category filter. The number of results is announced to screen readers.
14. **Mix of CTA and non-CTA links** – Home page: "Reserve a Table" is the only CTA-styled link, while "Explore the Full Menu" uses an outlined secondary style. Reserve page: "Book My Table" is the only CTA.
15. **Responsive layout changes** – The Home hero becomes two columns at 64rem; menu cards change from compact rows on phones to two and three columns of large cards; the Reserve page becomes two columns at 64rem; the menu search and filters sit side by side at 70rem.
16. **Deployed to a public site** – See the Live Site link above.

## Accessibility

- Meets WCAG 2.1 A/AA color contrast, with a visible focus indicator on every interactive element
- Every image has meaningful alt text
- Every form field has an explicit `<label>` connected with `for` and `id`
- Usable with a mouse, a keyboard, and touch, at screen widths from 20rem to 75rem

## Image Credits

All photographs are my own. See `licenses.txt` for the full list of images and their license.