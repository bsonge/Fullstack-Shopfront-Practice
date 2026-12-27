<script setup lang="ts">
import FancyTable from '@/components/FancyTable/FancyTable.vue';



</script>

<template>
  <div class="storefront">
    <h1>This is the Storefront page</h1>
    <p>Find storefront items here!</p>

    <FancyTable />

    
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
