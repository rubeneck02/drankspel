<script>
    
    import Board from "./Board.svelte";
    
    // let players = [
    //     { name: 'player 1', icon: '/icons/spelers/dieren/Haan.png', position: 20, dice: "normal" ,finished: false},
    //   	{ name: 'Player 2', icon: '/icons/spelers/dieren/Kikker.png', position: 20, dice: "normal" ,finished: false},
    //   	{ name: 'Player 3', icon: '/icons/spelers/dieren/Koala.png',  position: 20, dice: "normal" ,finished: false},
    //   	{ name: 'Player 4', icon: '/icons/spelers/dieren/Koe.png', position: 20, dice: "normal" ,finished: false},
    // ]

    // Load game state from localStorage
    let players 
    let currentPlayer = 0
    let message_visible = false
    let throw_button_visible = true
    let gameOver = false
    let showQuitDialog = false

    // Load complete game state
    if (typeof window !== 'undefined' && localStorage.getItem('gameState')) {
        const savedState = JSON.parse(localStorage.getItem('gameState'))
        players = savedState.players || []
        currentPlayer = savedState.currentPlayer || 0
        message_visible = savedState.message_visible || false
        throw_button_visible = savedState.throw_button_visible || true
        gameOver = savedState.gameOver || false
    } else if (typeof window !== 'undefined' && localStorage.getItem('players')) {
        // Fallback for old format
        players = JSON.parse(localStorage.getItem('players'))
        // Reset positions to start for new games
        players = players.map(player => ({
            ...player,
            position: 1,
            finished: false,
            finishOrder: null
        }))
    }

    const dices = {
        normal: [1,2,3,4,5,6],
        cursed: [2,2,2,2,4]
    }

    // Function to save complete game state
    function saveGameState() {
        if (typeof window !== 'undefined') {
            const gameState = {
                players,
                currentPlayer,
                message_visible,
                throw_button_visible,
                gameOver
            }
            localStorage.setItem('gameState', JSON.stringify(gameState))
        }
    }

    // Function to show quit confirmation dialog
    function showQuitConfirmation() {
        showQuitDialog = true
    }

    // Function to confirm quitting and clear game state
    function confirmQuit() {
        if (typeof window !== 'undefined') {
            localStorage.removeItem('gameState')
            localStorage.removeItem('players')
        }
        window.location.href = '/'
    }

    // Function to cancel quitting
    function cancelQuit() {
        showQuitDialog = false
    }

    function changeCurrentPlayer() {

        // Start with the next player.
        currentPlayer = (currentPlayer + 1) % players.length;

        // Keep cycling until we find a player who hasn't finished.
        while (players[currentPlayer].finished) {
            currentPlayer = (currentPlayer + 1) % players.length;

            // Check if all players have finished.
            if (players.every(player => player.finished)) {
                console.log("All players have finished.");
                gameOver = true;
                saveGameState(); // Save state when game ends
                return; // Exit the function.
            }
        }

        saveGameState(); // Save state after changing player
    }
    function throwDice() {
        message_visible = false
        throw_button_visible = false
        let diceRoll = 0

        if (players[currentPlayer].dice == "normal") {
            diceRoll = dices["normal"][Math.floor(Math.random()*dices["normal"].length)];
        }
        else if (players[currentPlayer].dice == "cursed") {
            diceRoll = dices["cursed"][Math.floor(Math.random()*dices["cursed"].length)];
        }
        // diceRoll = 1
        // diceRoll = 32
        const startPosition = players[currentPlayer].position;
        const endPosition = startPosition + diceRoll;
        const steps = diceRoll; // Number of steps for the animation
        const stepInterval = 200; // Interval between steps in milliseconds

        let currentStep = 0;

        function movePlayer() {
            if (currentStep < steps) {
                players[currentPlayer].position = startPosition + currentStep + 1;
                players = [...players]; // Trigger reactivity
                saveGameState(); // Save state during movement

                currentStep++;
                setTimeout(movePlayer, stepInterval); // Move to the next step after a delay
            } else {
                players[currentPlayer].position = endPosition; // Ensure final position is set
                players = [...players]; // Trigger reactivity

                // show the message/assignment and disable throw button
                message_visible = true
                throw_button_visible = true
                saveGameState(); // Save state when movement ends

            }
        }

        movePlayer(); // Start the movement
    }



</script>

<header>
    <div class="header-container">
      <div class="left-icon" on:click={showQuitConfirmation}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
             stroke-linecap="round" stroke-linejoin="round" class="icon">
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
      </div>
    </div>
  </header>
    
  <div class="game-container">
    {#if gameOver}
        <div class="game game-over">
            <div class="board-game-container">
                <div class="game-over-board">
                    <div class="game-over-content">
                        <h2>Spel afgelopen!</h2>
                        <p>Alle spelers hebben de finish bereikt!</p>
                        <div class="final-positions">
                            <h3>Eindstand:</h3>
                            {#each players.sort((a, b) => (a.finishOrder || 999) - (b.finishOrder || 999)) as player, index}
                                <div class="player-result">
                                    <span class="position">{player.finishOrder || 'DNF'}.</span>
                                    <img src="{player.icon}" alt="{player.name}" class="player-icon">
                                    <span class="player-name">{player.name}</span>
                                </div>
                            {/each}
                        </div>
                    </div>
                </div>
            </div>
            <div class="throw-dice-buttons">
                <a href="/" class="new-game-button" on:click={() => {
                    if (typeof window !== 'undefined') {
                        localStorage.removeItem('gameState');
                        localStorage.removeItem('players');
                    }
                }}>Nieuw Spel</a>
            </div>
        </div>
    {:else}
        <div class="game">
            <div class="board-game-container">
                {#if players}
                <Board {players} {currentPlayer} {changeCurrentPlayer} bind:message_visible {saveGameState}/>
                {/if}

            </div>
            <div class="current-player-message">
                {#if players}
                <div class="turn-indicator" class:disabled={!throw_button_visible || message_visible}>
                    <img src="{players[currentPlayer].icon}" alt="{players[currentPlayer].name}" class="current-player-icon">
                    <div class="turn-text">
                        <span class="player-name">{players[currentPlayer].name}</span>
                        <span class="turn-status">is aan de beurt!</span>
                    </div>
                </div>
                {/if}
            </div>
            <div class="throw-dice-buttons">
                <a on:click={throwDice} href="#" class:disabled={!throw_button_visible || message_visible}>Gooi</a>
            </div>
        </div>
    {/if}
  </div>

  <!-- Quit Confirmation Dialog -->
  {#if showQuitDialog}
    <div class="quit-dialog-overlay">
      <div class="quit-dialog">
        <div class="quit-dialog-content">
          <h3>Spel Verlaten?</h3>
          <p>Weet je zeker dat je het spel wilt verlaten? Je game progressie gaat verloren.</p>
          <div class="quit-dialog-buttons">
            <button class="quit-cancel-btn" on:click={cancelQuit}>Annuleren</button>
            <button class="quit-confirm-btn" on:click={confirmQuit}>Verlaten</button>
          </div>
        </div>
      </div>
    </div>
  {/if}
    
  <style>

.game-container{
	display: flex;
	justify-content: center;
	align-items: start;
	height: 90%;
	padding: 10px 10px;	
}

.game{
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	width: 90%;
    height: 100%;
}

.game.game-over{
    height: auto;
    justify-content: flex-start;
    gap: 20px;
}

.board-game-container{
    height: 100%;
}

.current-player-message {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 10px 0;
}

.turn-indicator {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    padding: 15px 0;
    transition: all 0.3s ease;
    opacity: 1;
}

.turn-indicator.disabled {
    opacity: 0;
    transition: opacity 0.2s linear;
}

.current-player-icon {
    width: 35px;
    height: 35px;
    object-fit: contain;
    margin-right: 12px;
}

.turn-text {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
}

.turn-text .player-name {
    color: var(--color-bg-4);
    font-weight: bold;
    font-size: 1.2rem;
}

.turn-text .turn-status {
    color: var(--color-bg-4);
    font-size: 1rem;
}

.throw-dice-buttons{
	display: flex;
	flex-direction: column;
	text-align: center;
}
.throw-dice-buttons a{
  text-decoration: none;
  color: white;
  background-color: var(--color-bg-2);
  padding: 8px 12px;
  border: 1px solid #ccc; /* Example border for buttons */
  border-radius: 20px; /* Example border radius */
  padding: 20px 0;
  margin: 10px 0;
}

.throw-dice-buttons a.disabled {
    filter: blur(2px);
    cursor: not-allowed;
    pointer-events: none;
}

.game-over-board {
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: var(--color-bg-0);
    padding: 20px;
    border-radius: 20px;
    min-height: 400px;
    max-height: 500px;
}

.game-over-content {
    text-align: center;
    color: white;
    width: 100%;
}

.game-over-content h2 {
    font-size: 2rem;
    margin-bottom: 1rem;
    color: var(--color-bg-1);
}

.game-over-content p {
    font-size: 1.1rem;
    margin-bottom: 2rem;
}

.final-positions {
    margin: 2rem 0;
}

.final-positions h3 {
    font-size: 1.3rem;
    margin-bottom: 1.5rem;
    color: var(--color-bg-1);
}

.player-result {
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 1rem 0;
    padding: 10px;
    background-color: var(--color-bg-2);
    border-radius: 15px;
    gap: 10px;
}

.position {
    font-weight: bold;
    font-size: 1.2rem;
    color: var(--color-bg-4);
    min-width: 30px;
}

.player-icon {
    width: 40px;
    height: 40px;
    object-fit: contain;
}

.player-name {
    font-size: 1.1rem;
    font-weight: bold;
    color: var(--color-bg-4);
}

.new-game-button {
    text-decoration: none;
    color: white;
    background-color: var(--color-bg-2);
    padding: 8px 12px;
    border: 1px solid #ccc;
    border-radius: 20px;
    padding: 20px 0;
    margin: 10px 0;
    font-size: 1.1rem;
    transition: background-color 0.3s ease;
}

.new-game-button:hover {
    background-color: var(--color-bg-4);
}

/* Quit Confirmation Dialog */
.quit-dialog-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.7);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
}

.quit-dialog {
    background: white;
    border-radius: 20px;
    padding: 30px;
    max-width: 320px;
    width: 85%;
    text-align: center;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.quit-dialog-content h3 {
    color: var(--color-bg-0);
    font-size: 1.5rem;
    margin-bottom: 15px;
}

.quit-dialog-content p {
    color: #666;
    font-size: 1rem;
    line-height: 1.5;
    margin-bottom: 25px;
}

.quit-dialog-buttons {
    display: flex;
    gap: 15px;
    justify-content: center;
}

.quit-cancel-btn, .quit-confirm-btn {
    padding: 12px 25px;
    border: none;
    border-radius: 15px;
    font-size: 1rem;
    font-weight: bold;
    cursor: pointer;
    transition: all 0.2s ease;
}

.quit-cancel-btn {
    background-color: #f0f0f0;
    color: #666;
}

.quit-cancel-btn:hover {
    background-color: #e0e0e0;
}

.quit-confirm-btn {
    background-color: var(--color-bg-0);
    color: white;
}

.quit-confirm-btn:hover {
    background-color: var(--color-bg-3);
}

  </style>
