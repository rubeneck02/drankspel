import { z as copy_payload, F as assign_payload, w as pop, u as push, G as ensure_array_like } from "../../../chunks/index.js";
import "@sveltejs/kit/internal";
import "../../../chunks/exports.js";
import { e as escape_html } from "../../../chunks/attributes.js";
import "clsx";
import "../../../chunks/state.svelte.js";
function _page($$payload, $$props) {
  push();
  let players = [];
  let $$settled = true;
  let $$inner_payload;
  function $$render_inner($$payload2) {
    $$payload2.out.push(`<header><div class="header-container"><div class="left-icon"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"/> <span class="material-symbols-outlined">arrow_back</span></div></div></header> `);
    {
      $$payload2.out.push("<!--[!-->");
      const each_array = ensure_array_like(players);
      $$payload2.out.push(`<div class="create-game-container"><div class="create-game"><div class="add-player-container"><div class="players"><!--[-->`);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let player = each_array[$$index];
        $$payload2.out.push(`<a href="#">${escape_html(player.name)}</a>`);
      }
      $$payload2.out.push(`<!--]--></div></div> <div class="start-game-buttons"><a>Add Player</a> <a href="/game">Start game</a></div></div></div>`);
    }
    $$payload2.out.push(`<!--]-->`);
  }
  do {
    $$settled = true;
    $$inner_payload = copy_payload($$payload);
    $$render_inner($$inner_payload);
  } while (!$$settled);
  assign_payload($$payload, $$inner_payload);
  pop();
}
export {
  _page as default
};
