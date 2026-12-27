// The drawn pictures, bundled so every screen works before the server answers, and offline.
import katalog from '../../public/bilder/manifest.json';

export { katalog };
export const bildMed = new Map(katalog.map((s) => [s.id, s]));
export const finns = (id) => bildMed.has(id);
