import * as universal from '../entries/pages/game/_page.js';

export const index = 4;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/game/_page.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/game/+page.js";
export const imports = ["_app/immutable/nodes/4.D2WzE4uG.js","_app/immutable/chunks/DsnmJJEf.js","_app/immutable/chunks/DbFm0kQK.js","_app/immutable/chunks/csQjN7xH.js","_app/immutable/chunks/WsgxsC_t.js","_app/immutable/chunks/CIFqOFj7.js","_app/immutable/chunks/BJbOcmCi.js","_app/immutable/chunks/CxcVnWzs.js","_app/immutable/chunks/B3b6pVXy.js","_app/immutable/chunks/DWeahTBa.js"];
export const stylesheets = ["_app/immutable/assets/4.BZ6mcgH1.css"];
export const fonts = [];
