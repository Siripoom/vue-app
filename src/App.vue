<script setup>
// ref for reactivity
import { ref } from "vue";
// import Com_1 from '@/components/Com_1.vue';
import Com_1 from "./components/Com_1.vue";
import Nav from "./components/nav.vue";

import { RouterView } from 'vue-router'

// reactive variable
const count = ref(0);

// crate an arrow function to increment the count
const increment = () => {
  count.value++;
};
/* ส่วนสำหรับวาง script ของ Vue*/
const message = "Hello, Vue 3 with Vite!";
</script>

<template>
  <!-- Add Navigation Bar -->
  <Nav />
   <RouterView />
  <!-- ส่วนสำหรับวาง html ของ vue-->
  <!-- <div class="content">
    <div class="text">{{ message }}</div>
    <hr />
    <div class="text">Count: {{ count }}</div>
    <button @click="increment">Increment</button>
    <hr /> -->
    <!-- // ใช้ Com_1.vue component -->
    <!-- <Com_1 />
  </div> -->
</template>

<style>
/* สำหรับใส่ style ของ component */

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
</style>
