<template>
    <div class="backdrop" @click="closeModal">
        <div class="modal" :class="{ sale: theme ==='sale' }" @click.stop>
            <h1>{{header}}</h1>
            <p>{{text}}</p>
        </div>

    </div>
</template>





<script>
export default {
    props: ['header', 'text', 'theme'],
    methods: {
        closeModal() {
            this.$emit('close')
        }
    }
}
        
</script>






<style scoped>
.modal {
    width: 400px;
    padding: 2px;
    margin: 100px auto; 
    background-color: rgb(226, 173, 173);
    border-radius: 10px;
}

.backdrop {
    position: fixed;
    inset: 0;
    inset: 0;
    display: flex;
    justify-content: center;
    align-items: center;
   
}

p {
    color: black;
    text-align: center;
}

h1 {
    color: rgb(80, 236, 229);
    font-weight: bold;
    text-align: center;
}

modal.sale {
    background: blue;
    color: rgb(117, 119, 241);
}

modal.sale h1 {
    color: aqua;
}


</style>