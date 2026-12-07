

<template>
  <div>
    <h1>{{ title }}</h1>

    <Modal v-if="showModal" :header="header" :text="text" theme="sale" @close="toggleModal"/>
    <br>
    <br />
    <input type="text" ref="name" />
    <br><br>

    <button @click="handleClick">Click me</button>

    <button @click="toggleModal">Open Modal</button>
  </div>
</template>



<script>
import Modal from './components/Modal.vue'

export default {
  name: 'App',
  components: { Modal },
  data() {
    return {
      title: 'My first Vue.js App :)',
      header: 'Sign up for the giveaway',
      text: 'Grab your ninja swag for half price',
      showModal: false
    }
  },

  methods: {
    handleClick(){
      console.log(this.$refs.name)
      this.$refs.name.classList.add('active')
      this.$refs.name.focus()
    },
    toggleModal(){
      this.showModal = !this.showModal
    },
    
  },
}
</script>


<style>
#app {
  font-family: Avenir, Halvetica, Arial, sans-serif;
  text-align: center;
  color: #ffffff;
  margin-top: 60px;
}

h1 {
  border-bottom: 1px solid white;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  display: inline-block;
  text-align: center;
 
}

header {
  line-height: 1.5;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }
}
</style>
