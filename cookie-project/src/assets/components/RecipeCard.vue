<script setup>
defineProps(['recipe'])
import RecipeCardImage from './RecipeCardImage.vue'
import RecipeCardQuickview from './RecipeCardQuickview.vue'
import { ref } from 'vue'

const isImage = ref(true)
</script>

<template>
  <section class="recipe-card">
    <RecipeCardImage v-on:click="isImage = false" v-if="isImage" v-bind:recipe="recipe" />
    <RecipeCardQuickview v-else v-bind:recipe="recipe" />
  </section>
</template>

<style scoped>
/* RECIPE CARD STYLES */
.recipe-card {
  box-sizing: border-box;
  min-width: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  box-shadow: 0 0 5px #ddd;
  padding: 15px;
  text-align: center;
}
/* ----------------- */
</style>
