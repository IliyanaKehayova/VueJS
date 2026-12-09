<script setup>
import { ref } from 'vue'
import usersData from './assets/users.json'

const users = ref(usersData)
async function fetchUsers() {
  try {
    const response = await fetch('./assets/users.json')
    if (!response.ok) {
      throw new Error('Erreur de chargement des utilisateurs')
    }

    users.value = await response.json()
  } catch (error) {
    console.error(error)
  }
}
</script>

<template>
  <div v-for="user in users" v-bind:key="user.id">
    <p>{{ user.id }}</p>
    <p>{{ user.firstName }} {{ user.lastName }}</p>
    <p>{{ user.age }}</p>
  </div>
</template>

<style scoped>
div {
  color: rgb(255, 255, 255);
}
</style>
