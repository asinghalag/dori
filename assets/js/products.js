// assets/js/products.js
// Edit your catalog in this single file.
// For color variants: add { name, hex, image? }. If image is omitted, the main image stays and the UI shows “image coming soon”.

window.DORI_PRODUCTS = [
  {
    id: "dori-kurta-001",
    name: "Handloom Cotton Kurta",
    gender: "Men",
    category: "Kurtas",
    collection: "New Arrival",
    priceLabel: "₹1,899",
    mainImage: "assets/img/products/p1.jpg",
    gallery: ["assets/img/products/p1.jpg", "assets/img/products/p2.jpg"],
    description:
      "Lightweight handloom cotton kurta with a clean everyday silhouette. Soft on skin, breathable in heat.",
    moreColorsUrl: "", // optional: Google Drive link for extra color/fabric photos
    details: [
      "Fabric: Handloom Cotton",
      "Fit: Regular",
      "Care: Gentle wash, dry in shade"
    ],
    colors: [
      { name: "Ivory", hex: "#EEE7DA", image: "assets/img/products/p1.jpg" },
      { name: "Olive", hex: "#66765B", image: "assets/img/products/p2.jpg" },
      { name: "Indigo", hex: "#24304A" } // image coming soon
    ],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "dori-saree-001",
    name: "Festive Draped Saree",
    gender: "Women",
    category: "Sarees",
    collection: "Bestsellers",
    priceLabel: "₹3,499",
    mainImage: "assets/img/products/p3.jpg",
    gallery: ["assets/img/products/p3.jpg"],
    description:
      "Elegant drape with traditional motifs and a modern fall. Festive-ready without being heavy.",
    moreColorsUrl: "", // optional: Google Drive link for extra color/fabric photos
    details: [
      "Fabric: Silk Blend",
      "Length: 5.5m + Blouse Piece",
      "Care: Dry clean recommended"
    ],
    colors: [
      { name: "Maroon", hex: "#6B1F2B", image: "assets/img/products/p3.jpg" },
      { name: "Gold", hex: "#C9A34E" } // image coming soon
    ],
    sizes: ["Free Size"]
  },
  {
    id: "dori-set-001",
    name: "Everyday Co-ord Set",
    gender: "Women",
    category: "Sets",
    collection: "Style Essentials",
    priceLabel: "₹2,699",
    mainImage: "assets/img/products/p2.jpg",
    gallery: ["assets/img/products/p2.jpg", "assets/img/products/p1.jpg"],
    description:
      "Relaxed co-ord set designed for movement. Minimal details, maximum comfort.",
    moreColorsUrl: "", // optional: Google Drive link for extra color/fabric photos
    details: [
      "Fabric: Cotton Blend",
      "Fit: Relaxed",
      "Care: Machine wash cold"
    ],
    colors: [
      { name: "Sand", hex: "#D8C7AE", image: "assets/img/products/p2.jpg" },
      { name: "Charcoal", hex: "#2C2C2C" } // image coming soon
    ],
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: "dori-shirt-001",
    name: "Textured Casual Shirt",
    gender: "Men",
    category: "Shirts",
    collection: "Summer Collection",
    priceLabel: "₹1,599",
    mainImage: "assets/img/products/p2.jpg",
    gallery: ["assets/img/products/p2.jpg"],
    description:
      "Textured weave shirt with a clean collar. Works with denim, chinos, or layered under a jacket.",
    moreColorsUrl: "", // optional: Google Drive link for extra color/fabric photos
    details: [
      "Fabric: Cotton",
      "Fit: Regular",
      "Care: Machine wash"
    ],
    colors: [
      { name: "White", hex: "#F5F5F5", image: "assets/img/products/p2.jpg" },
      { name: "Sky", hex: "#A9C6D8" },
      { name: "Black", hex: "#111111" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"]
  }
];
