<!-- TODO: add price column -->
<script setup lang="ts">
import type { StoreItem } from '@/types/StoreItemTypes'

defineProps<{
  title: string
  headers: string[]
  items: StoreItem[]
}>()
</script>

<template>
  <div class="fancytablecontainer">
    <h4 class="">{{ title }}</h4>
    <div class="fancytable">
      <div class="fancytablerow">
        <div class="fancytablerowitem">
          <div>Title</div>
        </div>
        <div class="fancytablerowitem">
          <div>Item ID</div>
        </div>
        <div class="fancytablerowitem">
          <div>Amount in Stock</div>
        </div>
        <!-- <div class="fancytablerowitem">
          <div>Price</div>
        </div> -->
      </div>
      <div v-for="item in items" :key="item.id" class="fancytablerow">
        <div class="fancytablerowitem">
          <div>{{ item.title }}</div>
        </div>
        <div class="fancytablerowitem">
          <div>{{ item.id }}</div>
        </div>
        <div class="fancytablerowitem">
          <div>{{ item.amountStocked }}</div>
        </div>
        <!-- <div class="fancytablerowitem">
          <div>${{ item.price }}</div>
        </div> -->
      </div>
    </div>
  </div>
</template>

<style scoped>
h1 {
  font-weight: 500;
  font-size: 2.6rem;
  position: relative;
  top: -10px;
}

h3 {
  font-size: 1.2rem;
}

/* Fancy Table Styles */

.fancytablecontainer {
  margin-top: 2rem;
  padding: 1rem;
}

.fancytable {
  margin-top: 2rem;
  padding: 1rem;
}

.fancytable .fancytablerow {
  display: flex;
  justify-content: space-between;
  /* margin-bottom: 1rem; */
}

.fancytable .fancytablerow:first-child {
  background-color: #040013;
  color: white;
}

.fancytable .fancytablerow:nth-child(odd):not(:first-child) {
  background-color: #a4adfd11;
}

.fancytable .fancytablerowitem {
  flex: 1;
  text-align: center;
  padding: 0.5rem;
}

</style>
