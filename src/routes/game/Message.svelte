<script>
	import { scale } from 'svelte/transition';
	import { quintOut } from 'svelte/easing';

    export let message_visible
    export let current_square
    export let changeCurrentPlayer
    export let players
    export let currentPlayer

    function toggleMessageVisibility() {
        message_visible = false
        changeCurrentPlayer()
    }
</script>


<div class="message-container" transition:scale={{ duration: 500, delay: 0, opacity: 0, start: 0 }}>
    <div class="message-button">
        <div class="message">
            {#if players[currentPlayer].position < 32}
                <div class="rule-icon">
                    <img src="{current_square.icon}" alt="Rule">
                </div>
                <p>{current_square.text}</p>
            {:else}
                <div class="finish-icon">🏁</div>
                <p><strong>{players[currentPlayer].name}</strong> is over de finish!</p>
            {/if}
        </div>
        <div class="player-name-header">
            <strong>{players[currentPlayer].name}</strong>
        </div>
        <div class="done-button">
            <a on:click={toggleMessageVisibility} href="#">Gob!</a>
        </div>
    </div>
</div>

<style>
.message-container {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 2; /* Ensures the message is above the board */
    background-color: var(--color-bg-4);
    border-radius: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
    border: 3px solid var(--color-bg-1);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
}

.message-button{
    height: 100%;
    width: 100%;
    display: flex;
    justify-content: space-evenly;
    flex-direction: column;
    align-items: center;
}

.message {
    color: white;
    width: 80%;
    display: flex;
	flex-direction: column;
	text-align: center;
}

.rule-icon {
    margin-bottom: 15px;
}

.rule-icon img {
    width: 50px;
    height: 50px;
    object-fit: contain;
    filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
}

.finish-icon {
    font-size: 50px;
    margin-bottom: 15px;
    filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
}

.message p {
    font-size: 1.1rem;
    line-height: 1.4;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
}

.message strong {
    color: var(--color-bg-1);
}

.player-name-header {
    margin-bottom: 15px;
}

.player-name-header strong {
    font-size: 1.3rem;
    color: var(--color-bg-1);
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.done-button {
    width: 80%;
    display: flex;
	flex-direction: column;
	text-align: center;
}
.done-button a{
  text-decoration: none;
  color: white;
  background-color: var(--color-bg-0);
  padding: 8px 12px;
  border-radius: 20px; /* Example border radius */
  padding: 20px 0;
  margin: 10px 0;
  z-index: 100;
  font-weight: bold;
  font-size: 1.1rem;
  transition: all 0.2s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.done-button a:hover {
  background-color: var(--color-bg-2);
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.3);
}
</style>