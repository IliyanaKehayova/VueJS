

<template>
  <div>
    <h1>{{ title }}</h1>
    <br />
    <input type="text" ref="name" />
    <br>
    <button @click="handleClick">Click me</button>
    
  </div>
</template>



<script>
export default {
  name: 'App',
  data() {
    return {
      title: 'My first App :)',
    }
  },

  methods: {
    handleClick(){
      console.log(this.$refs.name)
      this.$refs.name.classList.add('active')
      this.$refs.name.focus()
    }
  },
}
</script>


<style scoped>
h1 {
  border-bottom: 1px solid white;
  display: inline-block;
  text-align: left;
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
