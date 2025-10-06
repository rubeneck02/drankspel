<script>
	import { fade, fly } from 'svelte/transition';
    import Message from './Message.svelte';

    export let players = []
    export let message_visible
    export let currentPlayer
    export let changeCurrentPlayer
    export let saveGameState

    let current_square


    const board = [
    { position: 13, icon: '/icons/dranken/tequila.png',  text: "Gevangenis! Gooi 6 om vrij te komen. Drink een slok voor elk beurt" }, // index 0
    { position: 14, icon: '/icons/dranken/wijnglazen_proost.png', text: "Iedereen 3 slokken drinken" }, // index 1
    { position: 15, icon: '/icons/other/rest-relax-icon.png', text: "Je hoeft niks te doen" }, // index 2
    { position: 16, icon: '/icons/dranken/bierfles.png', text: "Je bent precies op de helft dat mag je vieren door een fles bier te atten"  }, // index 3
    { position: 17, icon: '/icons/other/speak-icon.png',  text: "Rijmen: kies een woord waar de rest op moet rijmen. verliezer mag drinken" }, // index 4
    { position: 18, icon: '/icons/dranken/shotglaasjesproost.png',   text: "Laat een ander 3 shotjes klaar zettern; 2 water en 1 vodka. Kies 2 lotgenoten en neem alle drie tegelijk de shot"}, // index 5
    { position: 19, icon: '/icons/other/hand-wave-icon.png', label: "go to start", text: "GOB! je mag weer naar het begin"}, // index 6

    { position: 12, icon: '/icons/other/number-seven-icon.png', text: "Juffen"}, // index 7
    { position: false }, // index 8
    { position: false }, // index 9
    { position: false }, // index 10
    { position: false }, // index 11
    { position: false }, // index 12
    { position: 20, icon: '/icons/other/dice-game-icon.png', label: "dice change", text: "Je dobbelsteen is veranderd naar 2,2,2,2,4 L" }, // index 13

    { position: 11, icon: '/icons/dranken/bier.png',  text: "Je moet 5 slokken drinken"}, // index 14
    { position: false }, // index 15
    { position: false }, // index 16
    { position: false }, // index 17
    { position: false }, // index 18
    { position: false }, // index 19
    { position: 21, icon: '/icons/other/euro-coin-color-icon.png',  text: "Kop of munt. Heb je het goed 5 slokken uitdelen anders zelf 5 slokken drinken" }, // index 20

    { position: 10, icon: '/icons/other/arrow-goes-left-right-icon.png',  text: "Rechts en links drinken 2 slokken"}, // index 21
    { position: false }, // index 22
    { position: false }, // index 23
    { position: false }, // index 24
    { position: false }, // index 25
    { position: false }, // index 26
    { position: 22, icon: '/icons/other/hand-protest-sign-icon.png',  text: "Speel steen papier schaar tegen iemand" }, // index 27

    { position: 9, icon: '/icons/other/smartphone-mobile-icon.png', text: "Drink een slok voor elke telefoon op tafel" }, // index 28
    { position: false }, // index 29
    { position: false }, // index 30
    { position: false }, // index 31
    { position: false }, // index 32
    { position: false }, // index 33
    { position: 23, icon: '/icons/other/hand-finger-left-color-icon.png',  text: "wijzen: iedereen wijst tegelijk naar iemand. gene met de meeste moet drinken" }, // index 34

    { position: 8, icon: '/icons/other/no-wc-icon.png', text: "Je mag niet meer naar de WC tenzij je 2 shotjes drinkt" }, // index 35
    { position: false }, // index 36
    { position: false }, // index 37
    { position: false }, // index 38
    { position: false }, // index 39
    { position: false }, // index 40
    { position: 24, icon: '/icons/dranken/bier.png',  text: "Je moet 5 slokken drinken" }, // index 41

    { position: 7, icon: '/icons/other/couple-icon.png', text: "Drink 3 slokken als je in een relatie zit" }, // index 42
    { position: 6, icon: '/icons/other/edit-list-icon.png',  text: "Maak een regel en drink 2 slokken" }, // index 43
    { position: 5, icon: '/icons/dranken/tequila.png',  text: "Drink een shot" }, // index 44
    { position: false }, // index 45
    { position: 27, icon: '/icons/other/arrow-bottom-direction-green-icon.png',  text: "iedereen korter dan jij moet drinken" }, // index 46
    { position: 26, icon: '/icons/other/arrow-top-direction-green-icon.png',  text: "iedereen langer dan jij moet drinken"}, // index 47
    { position: 25, icon: '/icons/other/male-remove-icon.png',  text: "Drink 3 slokken als je single bent"  }, // index 48

    { position: false }, // index 49
    { position: false }, // index 50
    { position: 4, icon: '/icons/dranken/wijnglazen_proost.png', text: "Iedereen 3 slokken drinken" }, // index 51
    { position: false }, // index 52
    { position: 28, icon: '/icons/dranken/bier-met-hand.png',  text: "Iedereen behalve jij 3 slokken drinken"}, // index 53
    { position: false }, // index 54
    { position: false }, // index 55
    
    { position: 1, icon: '/icons/other/start-icon.png', text: "Start"}, // index 56
    // { position: 2, icon: '/icons/other/friends-icon.png', text: "Je mag 2 mensen drinking budies maken"}, // index 57
    { position: 2, icon: '/icons/dranken/tequila.png',  text: "Gevangenis! Gooi 6 om vrij te komen. Drink een slok voor elk beurt" }, // index 0

    { position: 3, icon: '/icons/dranken/bier.png', text: "Je moet 5 slokken drinken" }, // index 58
    { position: false }, // index 59
    { position: 29, icon: '/icons/other/business-team-icon.png', text: "Voor elk speler die mee doet drink een slok" }, // index 60
    { position: 30, icon: '/icons/other/backward-red-icon.png', label: "5 steps back", text: "Ga 5 stappen terug" }, // index 61
    { position: 31, icon: '/icons/other/end-icon.png', label: "finish",  text: "Je bent op het eind geland je mag nog 1 laatste shot nemen"}  // index 62
    ];

    function isPlayerOnSquare(position, players) {
        return players.find(player => player.position === position);
    }

    function applySquareEffect(square, players, currentPlayer) {
        if (square.label == "go to start") {
            players[currentPlayer].position = 1;
        }
        else if (square.label == "dice change") {
            players[currentPlayer].dice = "cursed";
        }
        else if (square.label == "5 steps back") {
            players[currentPlayer].position -= 5;
        }
        else if (players[currentPlayer].position == 31) {
            players[currentPlayer].finished = true;
            players[currentPlayer].position = 32;
            // Track finish order
            if (!players[currentPlayer].finishOrder) {
                const finishedPlayers = players.filter(p => p.finished && p.finishOrder);
                players[currentPlayer].finishOrder = finishedPlayers.length + 1;
            }
        }

        // Handle case where player position > 31 (finished)
        if (players[currentPlayer].position > 31 && !players[currentPlayer].finished) {
            players[currentPlayer].finished = true;
            // Track finish order
            if (!players[currentPlayer].finishOrder) {
                const finishedPlayers = players.filter(p => p.finished && p.finishOrder);
                players[currentPlayer].finishOrder = finishedPlayers.length + 1;
            }
        }
    }

    // current player square
    $: {
        current_square = board.find(cell => cell.position === players[currentPlayer].position);

        // Apply game logic when player lands on a square
        if (current_square) {
            applySquareEffect(current_square, players, currentPlayer);
        }
    }
</script>

<div class="board-container">
    <div class="board">
        {#each board as square, i}
            {#if board[i].position}
                <div class="square field">
                    {#if isPlayerOnSquare(square.position, players)}
                        {#each players as player}
                            {#if square.position === player.position}
                                <img src="{player.icon}" alt="" transition:fly={{ duration: 0 }}>
                            {/if}
                        {/each}
                    {:else}
                        {#if square.icon}
                            <img class="rule" src="{square.icon}" alt="" transition:fly={{ duration: 0 }}>
                        {/if}
                    {/if}
                </div>
            {:else}
                <div class="square wall">
                    <p></p>
                </div>
            {/if}
        {/each}
    </div>
    {#if message_visible}
        <Message {current_square} {changeCurrentPlayer} bind:players {currentPlayer} bind:message_visible {saveGameState}/>
    {/if}
</div>

<style>
.board-container {
    display: grid;
    align-items: center;
    background-color: var(--color-bg-0);
    padding: 20px;
    border-radius: 20px;
    position: relative; /* Needed to position the message-container absolutely within this container */
}

.board {
    grid-column: 1;
    grid-row: 1;
    display: grid;
    grid-template-columns: repeat(7, 1fr); /* 7 columns */
    grid-template-rows: repeat(9, 1fr); /* 9 rows */
    gap: 5px;
    width: 100%;
    position: relative;
    z-index: 1; /* Ensures the board is below the message */
}

.square {
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 5px;
    aspect-ratio: 1;
    overflow: hidden;
}

.square.field{
    background-color: var(--color-bg-2);

}

.square.wall{
    background-color: var(--color-bg-0);
}

img{
    height: auto;
    width: 80%;

}
img.rule{
    width: 65%;

}

</style>