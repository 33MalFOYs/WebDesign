# Responsive Audio Accessories Store — Beginner Roadmap

## Project goal

Build a simple, responsive e-commerce store prototype for audio accessories using **HTML and CSS only**. The first version is a static website: visitors can browse products and read product details, but cart actions, searching, totals, checkout, and Telegram messages will not function yet.

The project is based on the class presentation's store concept: homepage, catalog, product details, cart, checkout, and desktop/tablet/phone layouts.

## What the first version includes

- A store header and navigation
- A welcome or featured-product section
- A product catalog with sample audio products
- Product images, names, prices, and descriptions
- A visual sample cart and order summary
- Responsive layouts for desktop, tablet, and phone

## What it does not do yet

HTML and CSS alone cannot update a cart, calculate totals, search/filter products, submit an order, or send a message to Telegram. Treat those controls as visual examples for now. JavaScript and possibly a backend or service integration can be considered later.

## Project files

Create this structure:

```text
audio-store/
├── index.html
├── styles.css
└── images/
```

- `index.html` contains the page content and structure.
- `styles.css` controls the appearance and responsive layout.
- `images/` contains product photos.

## Roadmap

### Step 1: Plan a small store

Choose a store name and start with three to six fictional products, such as headphones, earbuds, and speakers. Write down each product's name, price, and one-sentence description. Use consistent sample information throughout the site.

**Done when:** you have a short product list and know what sections the page needs.

### Step 2: Create the HTML page

In `index.html`, add these sections in order:

1. **Header:** store name and simple navigation links.
2. **Hero:** a short welcome message and one featured product.
3. **Catalog:** product cards with an image, name, price, and details link.
4. **Product details:** descriptions and prices for a few products.
5. **Cart preview:** a clearly labeled sample cart and total.
6. **Footer:** contact information or a short closing message.

Use semantic HTML such as headings, paragraphs, navigation, sections, links, and buttons. Buttons can be nonfunctional visual examples in this version.

**Done when:** the page content appears in the right order in a browser, even without styling.

### Step 3: Add basic CSS styling

In `styles.css`, set readable fonts, a small color palette, page spacing, and consistent styles for headings, links, and product cards. Use Flexbox for the header or navigation and CSS Grid for the catalog. Make product images display consistently with `object-fit: cover` where appropriate.

**Done when:** the page has clear sections and the product cards are easy to scan on a wide screen.

### Step 4: Make the layout responsive

Use CSS media queries so the catalog displays:

- **Desktop:** four columns
- **Tablet:** two columns
- **Phone:** one column

Let the header and navigation wrap or simplify on narrow screens. Keep images and text within the screen width.

**Done when:** the site fits a phone screen without sideways scrolling and the cards are readable.

### Step 5: Add product content and finish details

Add your chosen sample products and images. Check that each name, image, description, and price match. Add simple hover and focus styles to links and buttons with CSS.

**Done when:** the catalog feels consistent and links and controls are easy to identify.

### Step 6: Check the prototype

Open `index.html` in a browser. Inspect it at desktop, tablet, and phone widths. Confirm that the catalog changes from four columns to two to one, and that no content is clipped or overflowing.

**Done when:** all sections remain usable and readable at each screen size.

## Optional JavaScript phase — only if wanted later

After the HTML and CSS prototype is complete, JavaScript could add:

- Product search and category filters
- Add-to-cart behavior
- Quantity changes and item removal
- Automatic cart totals
- Checkout confirmation

Sending an order to a seller through Telegram would also require an appropriate integration or service. It is outside the HTML/CSS-only first version.

## Beginner-friendly build order

1. Make the page content in HTML.
2. Style it for a wide screen with CSS.
3. Add tablet and phone layouts.
4. Check and refine the prototype.
5. Decide later whether to add JavaScript.
