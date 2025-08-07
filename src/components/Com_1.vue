<script setup>
const message = "This is Com_1.vue component!";
</script>

<template>
<div class="text">{{ message }}</div>
<div class="text">This component is used in App.vue</div>
</template>

<style>
.text {
  font-size: 18px;
  color: green;
  text-align: center;
  margin-top: 20px;
}
</style>
