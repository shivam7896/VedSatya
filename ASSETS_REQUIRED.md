# Required Assets & Launch Checklist

This website is built with a **complete, interactive, physically-based 3D scrollytelling engine** using Three.js, React Three Fiber, GSAP + ScrollTrigger, Lenis, and Framer Motion.

Because no external packaging, branding, formulation dossier, or licensed 3D models were supplied in the workspace, **no brand names, ingredients, dosage specs, prices, AYUSH licenses, clinical results, or customer reviews have been invented**. Every placeholder connects through two central configuration files.

---

## 1. Brand, Product, Ingredients & Verified Copy

Edit **`src/config/site.ts`**:

- `brand.name` — Registered brand name / wordmark.
- `brand.email`, `brand.phone`, `brand.location` — Contact details.
- `product.name` — Approved label name.
- `product.price` & `product.priceDisplay` — Actual retail price (numeric value activates live cart subtotal calculations).
- `product.packageSize`, `product.dosageForm`, `product.directions`, `product.dimensions` — Verified from final packaging artwork.
- `product.manufacturer` & `product.licenseInfo` — Licensed manufacturer details and verified AYUSH license number.
- `product.shippingNote` — Verified delivery timelines and return policy.
- `ingredients[]` — Replace the 4 placeholder entries with actual formula botanicals:
  - Name & verified Latin binomial
  - Plant part used
  - Substantiated traditional context (avoid unverified medical/cure claims)
  - Scientific / Ayurvedic Pharmacopoeia reference note
  - Optional custom GLB path (`modelUrl`)
- `trust.credentials[]` — Insert only verified AYUSH license numbers, GMP/batch QC records, sourcing traceability, and consent-verified customer testimonials.

---

## 2. Replaceable 3D Models (Draco / Meshopt GLB)

Place optimized `.glb` files in `public/models/` and set their paths in **`src/config/assets.ts`**. While set to `null`, high-detail procedural Three.js geometry with PBR materials renders automatically.

| Asset Key | Suggested Path | Purpose | Recommended Specs |
| :--- | :--- | :--- | :--- |
| `models.productBottle` | `/models/product-bottle.glb` | Hero, Formula & Finale 3D medicine container | Draco compressed, < 2.5 MB, real-world UV label wrap |
| `models.productCarton` | `/models/product-carton.glb` | Optional outer packaging box | Draco compressed, < 1.5 MB |
| `models.lumbarSpine` | `/models/lumbar-pelvis-sciatic.glb` | Section 02 anatomical lumbar spine, sacrum, pelvis, femurs & sciatic nerve | Medically accurate mesh, separated nerve material for amber emissive highlight, < 4 MB |
| `models.nerveRootDetail` | `/models/nerve-root-closeup.glb` | Section 03 lumbar nerve root close-up | Clean quad topology, < 2.5 MB |
| `models.ingredients['ingredient-01..04']` | `/models/ingredient-01.glb` etc. | Section 05 individual botanical specimens | < 1.5 MB each, PBR albedo/roughness/normal maps |

---

## 3. Replaceable Textures & Static Fallbacks

Place high-resolution PNG/WebP assets in `public/textures/` and reference them in **`src/config/assets.ts`**:

| Asset Key | Suggested Path | Purpose |
| :--- | :--- | :--- |
| `textures.productLabel` | `/textures/bottle-label-front.png` | High-res 2048×1536 wrap label texture replacing the generated cotton-paper label |
| `textures.productFallbackImage` | `/textures/product-hero-fallback.png` | Studio photograph used automatically when WebGL is unavailable |

---

## 4. Legal & Checkout Integration

- Update policy modal copy in `src/components/Footer.tsx` with final Privacy Policy, Terms & Conditions, and Shipping/Returns text.
- Wire `handleCheckout()` in `src/components/CartDrawer.tsx` to your live checkout provider (e.g., Razorpay, Stripe, or Shopify Storefront API).
