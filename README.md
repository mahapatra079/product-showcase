# Product Showcase

A React app demonstrating product cards, component composition, and props.
The page includes a data-driven featured-products section and a separate
`ProductShowcase` component example.

## Concepts demonstrated

- **One-way data flow:** `App` passes product data to `ProductCard` and content to `Section`.
- **Data-driven rendering:** Product records are imported from `src/components/data/products.js` and rendered with `map`, using each product's `id` as its React key.
- **Props and destructuring:** `Section` and `ProductCard` destructure their props. `ProductCard` also provides defaults for `isOnSale` and `salePrice`.
- **Component composition and `children`:** `Section` and `Card` render nested JSX through `children`.
- **Conditional rendering:** Sale products display a badge and sale pricing.
- **Reusable components and event handling:** Product cards are reused, and their buttons respond to clicks with an alert.
- **Semantic page structure:** `App` uses `header` and `main`.

Product props include strings, numbers, and booleans. The source data is an array of objects, but each product is spread into individual props rather than passed as one object prop. The app does not demonstrate render props, named component slots, or passing a callback as a prop.

## Run the app

From this directory, install dependencies and start the development server:

```bash
npm install
npm start
```
