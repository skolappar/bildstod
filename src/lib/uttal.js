// How a picture's word is said aloud. The text on the screen stays as written; only the
// recording changes. Used by scripts/ljud.mjs, which keeps the spoken text in public/ljud/lines.json.
//   - "Fisk (mat)" -> "fisk": what is in parentheses tells pictures apart, it is not said;
//   - "Först–sedan" -> "först, sedan";
//   - a capital letter that only starts the word is lowered ("Borsta tänder" -> "borsta tänder"),
//     abbreviations stay ("NO", "USB-minne");
//   - then symbols/uttal.json fixes words the voice says wrong: { "NO": "en o" }.
export function spokenText(namn, uttal = {}) {
  let text = String(namn).replace(/\s*\([^)]*\)/g, '').replace(/\s*[–—]\s*/g, ', ').trim();
  if (/^\p{Lu}\p{Ll}/u.test(text)) text = text[0].toLowerCase() + text.slice(1);
  for (const [word, say] of Object.entries(uttal)) {
    const esc = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    text = text.replace(new RegExp(`(?<![\\p{L}\\p{N}])${esc}(?![\\p{L}\\p{N}])`, 'gu'), say);
  }
  return text;
}
