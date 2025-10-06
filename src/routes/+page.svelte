<script>
  import logo from '$lib/images/icon.png'
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';

  onMount(() => {
    if (typeof window !== 'undefined' && localStorage.getItem('gameState')) {
      goto('/game');
    }
  });
</script>

<header>
	<div class="header-container">
		<div class="left-icon">
			<img alt="The project logo" src={logo} class="logo"/>
		</div>
		<div class="right-icon">
			<img alt="The project logo" src={logo} class="logo"/>
		</div> 
	</div>
</header>

<div class="menu-container">
	<div class="menu">
		<div class="logo-big-container">
			<img alt="The project logo" src={logo} class="logo-big"/>
		</div>
		<div class="buttons">
			<a class="create-game-button" href="/createGame">Start Game</a>
            <!-- <a class="create-game-button" href="/game">Start Game</a> -->
			<a href="#">About</a>
			<a href="#">Settings</a>
		</div>
	</div>
</div>
	

<style>
.menu-container {
  min-height: 90vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.menu {
  margin-top: 0;
  margin-bottom: 0;
}

.logo-big-container {
  margin-bottom: 2rem;
}

@media (max-width: 600px) {
  .menu-container {
    min-height: 80vh;
  }
}
</style>
