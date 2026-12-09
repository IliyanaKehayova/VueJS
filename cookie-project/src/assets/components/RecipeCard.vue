<script setup>
defineProps(['recipe'])
import RecipeCardImage from './RecipeCardImage.vue'
import RecipeCardQuickview from './RecipeCardQuickview.vue'
import { ref } from 'vue'

const isImage = ref(true)
</script>

<template>
  <section class="recipe-card">
    <!---
    <RecipeCardImage v-if="isImage" v-on:click="isImage = false" v-bind:recipe="recipe" />
    <RecipeCardQuickview v-on:to-image="isImage = true" v-else v-bind:recipe="recipe" />
  -->

    <component
      v-bind:is="isImage ? RecipeCardImage : RecipeCardQuickview"
      v-bind:recipe="recipe"
      v-on:to-image="isImage = true"
      v-on:to-quickview="isImage = false"
    />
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
