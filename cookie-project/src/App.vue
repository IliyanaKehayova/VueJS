<script setup>
import Footer from './assets/components/Footer.vue'
import Header from './assets/components/Header.vue'
import RecipeCard from './assets/components/RecipeCard.vue'
import recipes from './assets/data.js'
import Banner from './assets/components/Banner.vue'
</script>

<template>
  <Header />
  <Banner>
    <p>🚨 <strong>NEW RECIPE:</strong> Triple Chocolate Chip Cookies! 🚨</p>
  </Banner>
  <main>
    <RecipeCard v-for="recipe in recipes" :key="recipe.title" :recipe="recipe" />
  </main>
  <Footer />
</template>

<style scoped>
/* BUTTON STYLES */
button {
  cursor: pointer;
  background: #d17862;
  color: white;
  font-weight: bold;
  border: 0;
  border-radius: 5px;
  padding: 5px 15px;
  font-size: 1rem;
  transition: transform 0.2s;
  margin: 10px 0;
}
button:hover {
  transform: scale(1.05);
}
/* ----------------- */

/* RECIPE LIST STYLES */
main {
  padding: 10px;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 10px;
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
