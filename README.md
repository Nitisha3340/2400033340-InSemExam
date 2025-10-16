# Product Listing with Category Filter (React + Vite)

This small app displays a predefined list of products and lets users filter them by category using a dropdown and quick filter buttons. It uses React's `useState` to manage the selected category and `Array.prototype.map` to render the filtered list.

## Features
- Predefined products: name, price, category
- Category filters: All, stationery, Bags, Electronics
- Dropdown + buttons for filtering
- Dynamic rendering with `useState`, `useMemo`, and `map`

## Run locally (Windows PowerShell)

From the project folder:

```powershell
# Install dependencies (already installed if you accepted during scaffolding)
npm install

# Start the dev server
npm run dev

# Build for production
npm run build

# Preview the production build
npm run preview
```

The dev server will print a local URL like http://localhost:5173 — open it in your browser.

## How it works

In `src/App.jsx`:
- `useState('All')` stores the currently selected category.
- `useMemo` derives `filteredProducts` based on the state.
- The dropdown (`<select>`) and buttons call `setSelectedCategory` to update state.
- The list is rendered with `filteredProducts.map(...)`.

```jsx
const [selectedCategory, setSelectedCategory] = useState('All')
const filteredProducts = useMemo(
	() => selectedCategory === 'All' ? PRODUCTS : PRODUCTS.filter(p => p.category === selectedCategory),
	[selectedCategory]
)
```

## Files to check
- `src/App.jsx` — UI, state, filtering, and rendering
- `src/App.css` — basic styling for filters and product grid
- `src/main.jsx` — React entry point
- `index.html` — root element and script

## Customization
- Edit the `PRODUCTS` array in `src/App.jsx` to add or change items.
- Adjust the `CATEGORIES` constant to match your data.

## License
This project is for learning/demo purposes.
