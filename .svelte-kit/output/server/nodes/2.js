import * as universal from '../entries/pages/_page.js';

export const index = 2;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_page.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/+page.js";
export const imports = ["_app/immutable/nodes/2.CCAlDEZi.js","_app/immutable/chunks/DsnmJJEf.js","_app/immutable/chunks/DbFm0kQK.js","_app/immutable/chunks/csQjN7xH.js","_app/immutable/chunks/B3b6pVXy.js","_app/immutable/chunks/CIFqOFj7.js"];
export const stylesheets = [];
export const fonts = [];
