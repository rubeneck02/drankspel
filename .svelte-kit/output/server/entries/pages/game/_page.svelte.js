import { u as push, J as bind_props, w as pop, z as copy_payload, F as assign_payload, G as ensure_array_like, K as attr_class } from "../../../chunks/index.js";
import { a as attr, e as escape_html } from "../../../chunks/attributes.js";
import { j as fallback } from "../../../chunks/utils.js";
function Message($$payload, $$props) {
  push();
  let message_visible = $$props["message_visible"];
  let current_square = $$props["current_square"];
  let changeCurrentPlayer = $$props["changeCurrentPlayer"];
  let players = $$props["players"];
  let currentPlayer = $$props["currentPlayer"];
  let saveGameState = $$props["saveGameState"];
  $$payload.out.push(`<div class="message-container svelte-1nc5pvv"><div class="message-button svelte-1nc5pvv"><div class="message svelte-1nc5pvv">`);
  if (players[currentPlayer].position < 32) {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<div class="rule-icon svelte-1nc5pvv"><img${attr("src", current_square.icon)} alt="Rule" class="svelte-1nc5pvv"/></div> <p class="svelte-1nc5pvv">${escape_html(current_square.text)}</p>`);
  } else {
    $$payload.out.push("<!--[!-->");
    $$payload.out.push(`<div class="finish-icon svelte-1nc5pvv">🏁</div> <p class="svelte-1nc5pvv"><strong class="svelte-1nc5pvv">${escape_html(players[currentPlayer].name)}</strong> is over de finish!</p>`);
  }
  $$payload.out.push(`<!--]--></div> <div class="done-button svelte-1nc5pvv"><a href="#" class="svelte-1nc5pvv">Gob!</a></div></div></div>`);
  bind_props($$props, {
    message_visible,
    current_square,
    changeCurrentPlayer,
    players,
    currentPlayer,
    saveGameState
  });
  pop();
}
function Board($$payload, $$props) {
  push();
  let players = fallback($$props["players"], () => [], true);
  let message_visible = $$props["message_visible"];
  let currentPlayer = $$props["currentPlayer"];
  let changeCurrentPlayer = $$props["changeCurrentPlayer"];
  let saveGameState = $$props["saveGameState"];
  let current_square;
  const board = [
    {
      position: 13,
      icon: "/icons/dranken/tequila.png",
      text: "Drink een shot"
    },
    // index 0
    {
      position: 14,
      icon: "/icons/dranken/wijnglazen_proost.png",
      text: "Iedereen 3 slokken drinken"
    },
    // index 1
    {
      position: 15,
      icon: "/icons/other/rest-relax-icon.png",
      text: "Je hoeft niks te doen"
    },
    // index 2
    {
      position: 16,
      icon: "/icons/dranken/bierfles.png",
      text: "Je bent precies op de helft dat mag je vieren door een fles bier te atten"
    },
    // index 3
    {
      position: 17,
      icon: "/icons/other/speak-icon.png",
      text: "Rijmen: kies een woord waar de rest op moet rijmen. verliezer mag drinken"
    },
    // index 4
    {
      position: 18,
      icon: "/icons/dranken/shotglaasjesproost.png",
      text: "Laat een ander 3 shotjes klaar zettern; 2 water en 1 vodka. Kies 2 lotgenoten en neem alle drie tegelijk de shot"
    },
    // index 5
    {
      position: 19,
      icon: "/icons/other/hand-wave-icon.png",
      label: "go to start",
      text: "GOB! je mag weer naar het begin"
    },
    // index 6
    {
      position: 12,
      icon: "/icons/other/number-seven-icon.png",
      text: "Juffen"
    },
    // index 7
    { position: false },
    // index 8
    { position: false },
    // index 9
    { position: false },
    // index 10
    { position: false },
    // index 11
    { position: false },
    // index 12
    {
      position: 20,
      icon: "/icons/other/dice-game-icon.png",
      label: "dice change",
      text: "Je dobbelsteen is veranderd naar 2,2,2,2,4 L"
    },
    // index 13
    {
      position: 11,
      icon: "/icons/dranken/bier.png",
      text: "Je moet 5 slokken drinken"
    },
    // index 14
    { position: false },
    // index 15
    { position: false },
    // index 16
    { position: false },
    // index 17
    { position: false },
    // index 18
    { position: false },
    // index 19
    {
      position: 21,
      icon: "/icons/other/euro-coin-color-icon.png",
      text: "Kop of munt. Heb je het goed 5 slokken uitdelen anders zelf 5 slokken drinken"
    },
    // index 20
    {
      position: 10,
      icon: "/icons/other/arrow-goes-left-right-icon.png",
      text: "Rechts en links drinken 2 slokken"
    },
    // index 21
    { position: false },
    // index 22
    { position: false },
    // index 23
    { position: false },
    // index 24
    { position: false },
    // index 25
    { position: false },
    // index 26
    {
      position: 22,
      icon: "/icons/other/hand-protest-sign-icon.png",
      text: "Speel steen papier schaar tegen iemand"
    },
    // index 27
    {
      position: 9,
      icon: "/icons/other/smartphone-mobile-icon.png",
      text: "Drink een slok voor elke telefoon op tafel"
    },
    // index 28
    { position: false },
    // index 29
    { position: false },
    // index 30
    { position: false },
    // index 31
    { position: false },
    // index 32
    { position: false },
    // index 33
    {
      position: 23,
      icon: "/icons/other/hand-finger-left-color-icon.png",
      text: "wijzen: iedereen wijst tegelijk naar iemand. gene met de meeste moet drinken"
    },
    // index 34
    {
      position: 8,
      icon: "/icons/other/no-wc-icon.png",
      text: "Je mag niet meer naar de WC tenzij je 2 shotjes drinkt"
    },
    // index 35
    { position: false },
    // index 36
    { position: false },
    // index 37
    { position: false },
    // index 38
    { position: false },
    // index 39
    { position: false },
    // index 40
    {
      position: 24,
      icon: "/icons/dranken/bier.png",
      text: "Je moet 5 slokken drinken"
    },
    // index 41
    {
      position: 7,
      icon: "/icons/other/couple-icon.png",
      text: "Drink 3 slokken als je in een relatie zit"
    },
    // index 42
    {
      position: 6,
      icon: "/icons/other/edit-list-icon.png",
      text: "Maak een regel en drink 2 slokken"
    },
    // index 43
    {
      position: 5,
      icon: "/icons/dranken/tequila.png",
      text: "Drink een shot"
    },
    // index 44
    { position: false },
    // index 45
    {
      position: 27,
      icon: "/icons/other/arrow-bottom-direction-green-icon.png",
      text: "iedereen korter dan jij moet drinken"
    },
    // index 46
    {
      position: 26,
      icon: "/icons/other/arrow-top-direction-green-icon.png",
      text: "iedereen langer dan jij moet drinken"
    },
    // index 47
    {
      position: 25,
      icon: "/icons/other/male-remove-icon.png",
      text: "Drink 3 slokken als je single bent"
    },
    // index 48
    { position: false },
    // index 49
    { position: false },
    // index 50
    {
      position: 4,
      icon: "/icons/dranken/wijnglazen_proost.png",
      text: "Iedereen 3 slokken drinken"
    },
    // index 51
    { position: false },
    // index 52
    {
      position: 28,
      icon: "/icons/dranken/bier-met-hand.png",
      text: "Iedereen behalve jij 3 slokken drinken"
    },
    // index 53
    { position: false },
    // index 54
    { position: false },
    // index 55
    {
      position: 1,
      icon: "/icons/other/start-icon.png",
      text: "Start"
    },
    // index 56
    {
      position: 2,
      icon: "/icons/other/friends-icon.png",
      text: "Je mag 2 mensen drinking budies maken"
    },
    // index 57
    {
      position: 3,
      icon: "/icons/dranken/bier.png",
      text: "Je moet 5 slokken drinken"
    },
    // index 58
    { position: false },
    // index 59
    {
      position: 29,
      icon: "/icons/other/business-team-icon.png",
      text: "Voor elk speler die mee doet drink een slok"
    },
    // index 60
    {
      position: 30,
      icon: "/icons/other/backward-red-icon.png",
      label: "5 steps back",
      text: "Ga 5 stappen terug"
    },
    // index 61
    {
      position: 31,
      icon: "/icons/other/end-icon.png",
      label: "finish",
      text: "Je bent op het eind geland je mag nog 1 laatste shot nemen"
    }
    // index 62
  ];
  function isPlayerOnSquare(position, players2) {
    return players2.find((player) => player.position === position);
  }
  {
    current_square = board.find((cell) => cell.position === players[currentPlayer].position);
  }
  let $$settled = true;
  let $$inner_payload;
  function $$render_inner($$payload2) {
    const each_array = ensure_array_like(board);
    $$payload2.out.push(`<div class="board-container svelte-mvxx8f"><div class="board svelte-mvxx8f"><!--[-->`);
    for (let i = 0, $$length = each_array.length; i < $$length; i++) {
      let square = each_array[i];
      if (board[i].position) {
        $$payload2.out.push("<!--[-->");
        $$payload2.out.push(`<div class="square field svelte-mvxx8f">`);
        if (isPlayerOnSquare(square.position, players)) {
          $$payload2.out.push("<!--[-->");
          const each_array_1 = ensure_array_like(players);
          $$payload2.out.push(`<!--[-->`);
          for (let $$index = 0, $$length2 = each_array_1.length; $$index < $$length2; $$index++) {
            let player = each_array_1[$$index];
            if (square.position === player.position) {
              $$payload2.out.push("<!--[-->");
              $$payload2.out.push(`<img${attr("src", player.icon)} alt="" class="svelte-mvxx8f"/>`);
            } else {
              $$payload2.out.push("<!--[!-->");
            }
            $$payload2.out.push(`<!--]-->`);
          }
          $$payload2.out.push(`<!--]-->`);
        } else {
          $$payload2.out.push("<!--[!-->");
          if (square.icon) {
            $$payload2.out.push("<!--[-->");
            $$payload2.out.push(`<img class="rule svelte-mvxx8f"${attr("src", square.icon)} alt=""/>`);
          } else {
            $$payload2.out.push("<!--[!-->");
          }
          $$payload2.out.push(`<!--]-->`);
        }
        $$payload2.out.push(`<!--]--></div>`);
      } else {
        $$payload2.out.push("<!--[!-->");
        $$payload2.out.push(`<div class="square wall svelte-mvxx8f"><p></p></div>`);
      }
      $$payload2.out.push(`<!--]-->`);
    }
    $$payload2.out.push(`<!--]--></div> `);
    if (message_visible) {
      $$payload2.out.push("<!--[-->");
      Message($$payload2, {
        current_square,
        changeCurrentPlayer,
        currentPlayer,
        saveGameState,
        get players() {
          return players;
        },
        set players($$value) {
          players = $$value;
          $$settled = false;
        },
        get message_visible() {
          return message_visible;
        },
        set message_visible($$value) {
          message_visible = $$value;
          $$settled = false;
        }
      });
    } else {
      $$payload2.out.push("<!--[!-->");
    }
    $$payload2.out.push(`<!--]--></div>`);
  }
  do {
    $$settled = true;
    $$inner_payload = copy_payload($$payload);
    $$render_inner($$inner_payload);
  } while (!$$settled);
  assign_payload($$payload, $$inner_payload);
  bind_props($$props, {
    players,
    message_visible,
    currentPlayer,
    changeCurrentPlayer,
    saveGameState
  });
  pop();
}
function _page($$payload) {
  let players;
  let currentPlayer = 0;
  let message_visible = false;
  let throw_button_visible = true;
  let gameOver = false;
  if (typeof window !== "undefined" && localStorage.getItem("gameState")) {
    const savedState = JSON.parse(localStorage.getItem("gameState"));
    players = savedState.players || [];
    currentPlayer = savedState.currentPlayer || 0;
    message_visible = savedState.message_visible || false;
    throw_button_visible = savedState.throw_button_visible || true;
    gameOver = savedState.gameOver || false;
  } else if (typeof window !== "undefined" && localStorage.getItem("players")) {
    players = JSON.parse(localStorage.getItem("players"));
    players = players.map((player) => ({ ...player, position: 1, finished: false, finishOrder: null }));
  }
  function saveGameState() {
    if (typeof window !== "undefined") {
      const gameState = {
        players,
        currentPlayer,
        message_visible,
        throw_button_visible,
        gameOver
      };
      localStorage.setItem("gameState", JSON.stringify(gameState));
    }
  }
  function changeCurrentPlayer() {
    currentPlayer = (currentPlayer + 1) % players.length;
    while (players[currentPlayer].finished) {
      currentPlayer = (currentPlayer + 1) % players.length;
      if (players.every((player) => player.finished)) {
        console.log("All players have finished.");
        gameOver = true;
        saveGameState();
        return;
      }
    }
    saveGameState();
  }
  let $$settled = true;
  let $$inner_payload;
  function $$render_inner($$payload2) {
    $$payload2.out.push(`<header><div class="header-container"><div class="left-icon"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"/> <span class="material-symbols-outlined">arrow_back</span></div></div></header> <div class="game-container svelte-1817utu">`);
    if (gameOver) {
      $$payload2.out.push("<!--[-->");
      const each_array = ensure_array_like(players.sort((a, b) => (a.finishOrder || 999) - (b.finishOrder || 999)));
      $$payload2.out.push(`<div class="game game-over svelte-1817utu"><div class="board-game-container svelte-1817utu"><div class="game-over-board svelte-1817utu"><div class="game-over-content svelte-1817utu"><h2 class="svelte-1817utu">Spel afgelopen!</h2> <p class="svelte-1817utu">Alle spelers hebben de finish bereikt!</p> <div class="final-positions svelte-1817utu"><h3 class="svelte-1817utu">Eindstand:</h3> <!--[-->`);
      for (let index = 0, $$length = each_array.length; index < $$length; index++) {
        let player = each_array[index];
        $$payload2.out.push(`<div class="player-result svelte-1817utu"><span class="position svelte-1817utu">${escape_html(player.finishOrder || "DNF")}.</span> <img${attr("src", player.icon)}${attr("alt", player.name)} class="player-icon svelte-1817utu"/> <span class="player-name svelte-1817utu">${escape_html(player.name)}</span></div>`);
      }
      $$payload2.out.push(`<!--]--></div></div></div></div> <div class="throw-dice-buttons svelte-1817utu"><a href="/" class="new-game-button svelte-1817utu">Nieuw Spel</a></div></div>`);
    } else {
      $$payload2.out.push("<!--[!-->");
      $$payload2.out.push(`<div class="game svelte-1817utu"><div class="board-game-container svelte-1817utu">`);
      if (players) {
        $$payload2.out.push("<!--[-->");
        Board($$payload2, {
          players,
          currentPlayer,
          changeCurrentPlayer,
          saveGameState,
          get message_visible() {
            return message_visible;
          },
          set message_visible($$value) {
            message_visible = $$value;
            $$settled = false;
          }
        });
      } else {
        $$payload2.out.push("<!--[!-->");
      }
      $$payload2.out.push(`<!--]--></div> <div class="current-player-message svelte-1817utu">`);
      if (players) {
        $$payload2.out.push("<!--[-->");
        $$payload2.out.push(`<div${attr_class("turn-indicator svelte-1817utu", void 0, { "disabled": !throw_button_visible || message_visible })}><img${attr("src", players[currentPlayer].icon)}${attr("alt", players[currentPlayer].name)} class="current-player-icon svelte-1817utu"/> <div class="turn-text svelte-1817utu"><span class="player-name svelte-1817utu">${escape_html(players[currentPlayer].name)}</span> <span class="turn-status svelte-1817utu">is aan de beurt!</span></div></div>`);
      } else {
        $$payload2.out.push("<!--[!-->");
      }
      $$payload2.out.push(`<!--]--></div> <div class="throw-dice-buttons svelte-1817utu"><a href="#"${attr_class("svelte-1817utu", void 0, { "disabled": !throw_button_visible || message_visible })}>Gooi</a></div></div>`);
    }
    $$payload2.out.push(`<!--]--></div> `);
    {
      $$payload2.out.push("<!--[!-->");
    }
    $$payload2.out.push(`<!--]-->`);
  }
  do {
    $$settled = true;
    $$inner_payload = copy_payload($$payload);
    $$render_inner($$inner_payload);
  } while (!$$settled);
  assign_payload($$payload, $$inner_payload);
}
export {
  _page as default
};
