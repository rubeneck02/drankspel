<script>

export let addPlayer
export let player = {name: "", icon: "", position: 1, dice: "normal"}
export let icons




// Function to toggle selection of an icon
function toggleSelection(index) {
    icons.forEach((icon, i) => {
        if(index == i) {
            icon.selected = true
            player.icon = icon.url
        }
        else{
            icon.selected = false
        }
    });
    icons = icons

}

</script>
  
<div class="create-player-container">
    <div class="create-player">
        <div class="add-player-container">
            <div class="player-name">
                <input type="text" bind:value={player.name} maxlength="15" placeholder="Write your name...">
            </div>
            <div class="icon-container">
                {#each icons as icon, index}
                <a class="grid-item {icon.selected ? 'selected' : ''}" on:click={() => toggleSelection(index)}>
                    <img 
                        src="{icon.url}" 
                        alt="icon"
                        loading="eager"
                        decoding="async"
                        fetchpriority="high"
                    >
                </a>
                {/each}
            </div>
        </div>
        <div class="created-player-buttons">
            {#if player.name == "" || player.icon == ""}
            
            <a href="#">Done</a>
            {:else}
            <a on:click={addPlayer(player)}>Done</a>
            {/if}
        </div>
    </div>
</div>
      
  
  <style>
  </style>
  