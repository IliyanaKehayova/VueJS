import './assets/main.css'
import { createApp } from 'vue'
import App from './App.vue'

createApp(App).mount('#app')

const hook = document.getElementById('myChart')

async function fetchUsers() {
  try {
    const response = await fetch('./src/assets/users.json')
    if (!response.ok) {
      throw new Error('Erreur de chargement des utilisateurs' + response.status)
    }

    let myData = await response.json()
    console.log(myData)

    const clients = []

    for (let i = 0; i < myData.length; i++) {
      clients.push(myData[i].id)
    }

    const depenses = []

    for (let j = 0; j < myData.length; j++) {
      depenses.push(myData[j].totalSpent)
    }

    new Chart(hook, {
      type: 'line',
      data: {
        label: 'numéro client',
        labels: clients,
        datasets: [
          {
            label: 'Depenses par client',
            data: depenses,
            borderWidth: 1,
            fill: true,
          },
        ],
      },
      options: {
        scales: {
          y: {
            beginAtZero: true,
            max: 800,
          },
        },
      },
    })
  } catch (error) {
    console.error('test :' + error)
  }
}

fetchUsers()
