/**
 * Replaceable 3D & Texture Asset Registry.
 * When real Draco/Meshopt-compressed GLB files or high-resolution packaging textures
 * are placed inside /public/models/ or /public/textures/, set the corresponding path below.
 * While set to `null`, the application renders high-detail procedural Three.js geometry
 * with PBR materials so every section stays genuinely interactive and 3D.
 */
export const ASSET_PATHS = {
  models: {
    productBottle: null as string | null,       // e.g. '/models/product-bottle.glb'
    productCarton: null as string | null,       // e.g. '/models/product-carton.glb'
    lumbarSpine: null as string | null,         // e.g. '/models/lumbar-pelvis-sciatic.glb'
    nerveRootDetail: null as string | null,     // e.g. '/models/nerve-root-closeup.glb'
    ingredients: {
      'ingredient-01': null as string | null,   // e.g. '/models/ingredient-01.glb'
      'ingredient-02': null as string | null,
      'ingredient-03': null as string | null,
      'ingredient-04': null as string | null,
    } as Record<string, string | null>,
  },
  textures: {
    productLabel: null as string | null,        // e.g. '/textures/bottle-label-front.png'
    productFallbackImage: null as string | null, // Optional static WebGL-fallback photo
  },
};
