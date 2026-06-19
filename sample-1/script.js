Vue.createApp({
  data() {
    return {
      imageUrl: "curry.jpg"
    };
  },

  methods: {
    changeImage() {
      this.imageUrl = "ramen.jpg";
    }
  }
}).mount("#app");