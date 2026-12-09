<script setup>
import Footer from './assets/components/Footer.vue'
import Header from './assets/components/Header.vue'
import RecipeCard from './assets/components/RecipeCard.vue'
import recipes from './assets/data.js'
import Banner from './assets/components/Banner.vue'
import Button from './assets/components/Button.vue'
</script>

<template>
  <Header />
  <Banner>
    <p>🚨 <strong>NEW RECIPE:</strong> Triple Chocolate Chip Cookies! 🚨</p>
  </Banner>
  <main>
    <RecipeCard v-for="recipe in recipes" :key="recipe.title" :recipe="recipe" />
  </main>
  <Button>Load more</Button>
  <Footer />
</template>

<style scoped>
/* RECIPE LIST STYLES */
main {
  padding: 10px;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 3rem;
  background: white;
}

@media (min-width: 414px) {
  main {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 768px) {
  main {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (min-width: 1200px) {
  main {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}
/* ----------------- */
</style>
