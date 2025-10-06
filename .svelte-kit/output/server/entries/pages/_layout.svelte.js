import { x as slot } from "../../chunks/index.js";
function _layout($$payload, $$props) {
  $$payload.out.push(`<div class="app"><main><!---->`);
  slot($$payload, $$props, "default", {});
  $$payload.out.push(`<!----></main></div>`);
}
export {
  _layout as default
};
