// Shared by the WebGL particle scene and the hero, which points annotations at the sphere.
// Kept free of three.js so the hero can import it without pulling in the renderer.

export const CAMERA_Z = 6;
export const FOV = 45;
export const SPHERE_RADIUS = 1.55;

/** Where the hero sphere sits on large screens, in world units (visible height is about 5). */
export const HOME_LOOK = { x: 2.25, y: 0.05, scale: 0.88 };

/** Screen position and radius in CSS pixels of the hero sphere for a viewport of w by h. */
export function homeSphereOnScreen(w: number, h: number) {
  const tanHalf = Math.tan((FOV * Math.PI) / 360);
  const halfH = tanHalf * CAMERA_Z;
  const halfW = halfH * (w / h);
  const radius = SPHERE_RADIUS * HOME_LOOK.scale;
  return {
    x: w / 2 + (HOME_LOOK.x / halfW) * (w / 2),
    y: h / 2 - (HOME_LOOK.y / halfH) * (h / 2),
    // Silhouette of a sphere seen in perspective, slightly larger than radius / halfH.
    r: (radius / Math.sqrt(CAMERA_Z * CAMERA_Z - radius * radius) / tanHalf) * (h / 2),
  };
}
