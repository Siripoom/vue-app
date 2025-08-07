<script setup>
import { ref } from 'vue';

const greeting = ref("");

const name = () =>{
  greeting.value = "Siripoom";
}
</script>

<template>
  <div class="content">
    <div class="text">Hello from Hello.vue!</div>
    <div class="text">Greeting: {{ greeting }}</div>
    <button @click="name">Set Name</button>
  </div>
</template>

<style scoped>
.content {
  padding: 20px;
}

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
</style>