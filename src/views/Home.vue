<script setup>
// ref for reactivity
import { ref } from "vue";
// import Com_1 from '@/components/Com_1.vue';
import Com_1 from "../components/Com_1.vue";

// reactive variable
const count = ref(0);

// create an arrow function to increment the count
const increment = () => {
  count.value++;
};

/* ส่วนสำหรับวาง script ของ Vue*/
const message = "Hello, Vue 3 with Vite!";
</script>

<template>
  <!-- ส่วนสำหรับวาง html ของ vue-->
  <div class="content">
    <div class="text">{{ message }}</div>
    <hr />
    <div class="text">Count: {{ count }}</div>
    <button @click="increment">Increment</button>
    <hr />
    <!-- // ใช้ Com_1.vue component -->
    <Com_1 />
  </div>
</template>

<style scoped>
.content {
  padding: 20px;
}

/* class selection */
.text {
  font-size: 20px;
  color: blue;
  text-align: center;
  margin-top: 50px;
}

button {
  display: block;
  margin: 20px auto;
  padding: 10px 20px;
  font-size: 16px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

button:hover {
  background-color: #0056b3;
}

hr {
  margin: 20px 0;
  border: none;
  border-top: 1px solid #ccc;
}
</style>
