# DORI | Product Catalog

[GitHub Pages deployment](https://asinghalag.github.io/dori/)

A static fashion catalog built with HTML, CSS and vanilla JavaScript. The interface supports browsing collections, viewing product details and exploring available colors and sizes. It is designed around a brand catalog and customer enquiries.

## Experience

- Browse the full catalog or filter by collection and category.
- Search product names, categories and descriptions.
- Explore dedicated product pages, image galleries and color swatches.
- View related products and navigate to the enquiry page.

## Structure

```mermaid
flowchart TD
    A["Product data"] --> B["JavaScript rendering"]
    B --> C["Catalog and search"]
    B --> D["Product detail pages"]
    C --> D
    D --> E["Contact / enquiry"]
```

| Path | Purpose |
| --- | --- |
| `index.html` | Landing page |
| `shop.html`, `men.html`, `women.html`, `new.html` | Collection listings |
| `product.html` | Product detail template |
| `contact.html` | Enquiries |
| [assets/js/products.js](assets/js/products.js) | Product catalog data |
| [assets/js/app.js](assets/js/app.js) | Filtering, search, product rendering and interactions |
| [assets/css/styles.css](assets/css/styles.css) | Shared visual system |
| `assets/img/` | Product photography and imagery |

## Local preview

No build tooling or package installation is required. Start a static server from the repository root:

```bash
python -m http.server 8000
```

Visit `http://localhost:8000`.

## Design scope

DORI is a catalog and contact experience. It does not currently implement shopping carts, payment processing, inventory synchronization or a server-side database. Product content and imagery are separate from the rendering logic, so the catalog can be updated directly in the data file.

Potential improvements include accessibility verification, image optimization and automated catalog validation.
