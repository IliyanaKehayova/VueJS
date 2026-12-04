import { createApp } from 'https://unpkg.com/vue@3/dist/vue.esm-browser.js';




const myApp = {

    data(){
        return {
            message: 'JavaScript part', 
            message2: 'Currently loading',
            name: 'Iliyana Kehayova',
            surname:"lyly",
            website: 'http://www.canva.com',
            websiteTag: '<a href="http://www.canva.com">Cliquez ici pour aller sur Canva </a>',
            age: '35'
                };
           },

           computed: { fullMessage(){

            return ` ${this.surname} surnom de ${this.name}`
           }},

           methods: {
                greet: function(time){
                    return 'Good' + time + ', '+ this.name;
                },
                add: function(){
                    this.age++;

                },
                substract: function(){
                    this.age--;

                }
           
                     }
    }

createApp(myApp).mount('#app');










const mySecondApp = {

    data(){
        return {
            url: 'https://georgerrmartin.com/',
            showBooks: true,
            books:[
                {title: 'A Game Of Thrones', author: 'George R R Martin', img: 'assets/img/1.jpg', isFav: true},
                {title: 'A Clash Of Kings', author: 'George R R Martin', img: 'assets/img/2.jpg', isFav: true},
                {title: 'A Storm Of Swords', author: 'George R R Martin', img: 'assets/img/3.jpg', isFav: false},
                {title: 'A Feast For Crows', author: 'George R R Martin', img: 'assets/img/4.jpg', isFav: true},
                {title: 'A Dance With Dragons', author: 'George R R Martin', img: 'assets/img/5.jpg', isFav: true},
                {title: 'Winds Of Winter', author: 'George R R Martin', img: 'assets/img/6.jpg', isFav: false},
                {title: 'A Dream Of Spring', author: 'George R R Martin', img: 'assets/img/7.jpg', isFav: true}
            ],
            titleBook: 'A Game of Thrones',
            author: 'George R R Martin',
            age: '68',
            x: 0,
            y: 0
        }
    },


    computed: {
        filteredBooks(){

            return this.books.filter((book) =>
            book.isFav)
        }


    },

    methods: {

        toggleFav(book){
            book.isFav =!book.isFav

        },


        handleEvent(e, data){
            console.log(e, e.type)
            if(data){
                console.log(data);
            }
        },

        handleMousemove(e){
            this.x = e.offsetX
            this.y = e.offsetY
        },

        toggleShowBooks(){
            this.showBooks = !this.showBooks;
        },


        changeTitle: function(){
            this.titleBook = "Winds of Winter" 
        }
    }

}

createApp(mySecondApp).mount('#secondApp');