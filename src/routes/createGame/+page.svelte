<script>
    import AddEditPlayerScreen from "./AddEditPlayerScreen.svelte";
    import { goto } from '$app/navigation';

    let players = []
    let showAddEditPlayerScreen = false

    let imageModules = [
        "/icons/spelers/dieren/Haan.png",
        "/icons/spelers/dieren/Kikker.png",
        "/icons/spelers/dieren/Koala.png",
        "/icons/spelers/dieren/Koe.png",
        "/icons/spelers/dieren/Krab.png",
        "/icons/spelers/dieren/Krokodil.png",
        "/icons/spelers/dieren/Kwal.png",
        "/icons/spelers/dieren/Mol.png",
        "/icons/spelers/dieren/Papegaai.png",
        "/icons/spelers/dieren/Muis.png",
        "/icons/spelers/eten/burger.png",
    ];

    let icons = []
    icons = imageModules.map((url) => ({ url, selected: false }));

    function goBack() {
        if(showAddEditPlayerScreen) {
            showAddEditPlayerScreen = false
        }
        else{
            goto('/')
        }
    }

    function togglePage() {
        showAddEditPlayerScreen = !showAddEditPlayerScreen
    }

    function addPlayer(player){
        players = [...players ,player]
        icons = icons.filter(icon => icon.url !== player.icon);
        showAddEditPlayerScreen = false

    }

    function startGame(){
        localStorage.setItem('players', JSON.stringify(players))
    }

  
</script>
  
<header>
  <div class="header-container">
    <div class="left-icon" on:click={goBack}>
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
           stroke-linecap="round" stroke-linejoin="round" class="icon">
        <polyline points="15 18 9 12 15 6"></polyline>
      </svg>
    </div>
  </div>
</header>
  
{#if showAddEditPlayerScreen}
<AddEditPlayerScreen {addPlayer} bind:icons/>
{:else}
<div class="create-game-container">
  <div class="create-game">
      <div class="add-player-container">
          <div class="players">
            {#each players as player}
            <a href="#">{player.name}</a>
            {/each}
          </div>
      </div>
      <div class="start-game-buttons">
        <a on:click={togglePage}>Add Player</a>
        <a on:click={startGame} href="/game">Start game</a>
      </div>
  </div>
</div>
{/if}
  
<style>
</style>