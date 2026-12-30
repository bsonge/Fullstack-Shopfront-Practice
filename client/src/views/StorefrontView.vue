<script setup lang="ts">
import {onMounted, ref} from 'vue';
import FancyTable from '@/components/FancyTable/FancyTable.vue';
import type { GameItem } from '@/types/StoreItemTypes';

const games = ref<GameItem[]>([]);
const loading = ref(true);
const error = ref('');


onMounted(async () => {
  try {
    const responseGames = await fetch('/api/games');
    games.value = await responseGames.json();
  } catch (e) {
    console.error('Failed to fetch API: ', e)
    error.value = 'Failed to fetch games';
  } finally {
    loading.value = false;
  }
})

</script>

<template>
  <div class="storefront">
    <h1>This is the Storefront page</h1>
    <p>Find storefront items here!</p>
    <p v-if="loading">Loading...</p>
    <p v-if="error"> ERROR! {{error}} </p>
    <FancyTable
      v-else
      title="Storefront Items"
      :headers="['Title', 'Stock']"
      :items="games"
    />

    
  </div>
</template>

<style>
@media (min-width: 1024px) {
  .about {
    min-height: 100vh;
    display: flex;
    align-items: center;
  }
}
</style>
