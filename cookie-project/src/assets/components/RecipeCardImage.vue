<script setup>
defineProps(['recipe'])
</script>

<template>
  <img class="recipe-card-image" :src="'/photos/' + recipe.image" :alt="recipe.title" />
</template>

<style scoped>
/* RECIPE CARD IMAGE STYLES */
.recipe-card-image {
  display: block;
  aspect-ratio: 1/1;
  width: 27rem;
  height: 27rem;
  object-fit: cover;
  border-radius: 5px;
  cursor: pointer;
  opacity: 0.9;
  transition: opacity 0.2s;
}
.recipe-card img:hover {
  opacity: 1;
}
/* ----------------- */
</style>
