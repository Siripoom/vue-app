<script setup>
import axios from "axios";

import { ref } from "vue";
const BASE_URL = "https://689471e4be3700414e133298.mockapi.io";

const users = ref([]);
const newUser = ref({ name: "", avatar: "" });

const fetchUsers = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/api/users`);
    users.value = response.data;
  } catch (error) {
    console.error("Error fetching users:", error);
  }
};

const createUsers = async () => {
  if (!newUser.value.name) return;
  try {
    await axios.post(`${BASE_URL}/api/users`, {
      name: newUser.value.name,
      avatar: newUser.value.avatar || "https://via.placeholder.com/150",
    });
    newUser.value = { name: "", avatar: "" };
    await fetchUsers();
  } catch (error) {
    console.error("Error creating user:", error);
  }
};

const deleteUser = async (id) => {
  try {
    await axios.delete(`${BASE_URL}/api/users/${id}`);
    await fetchUsers();
  } catch (error) {
    console.error("Error deleting user:", error);
  }
};

const updateUser = async (id, updatedData) => {
  try {
    await axios.put(`${BASE_URL}/api/users/${id}`, updatedData);
    await fetchUsers();
  } catch (error) {
    console.error("Error updating user:", error);
  }
};

//read id
const readUser = async (id) => {
  try {
    const response = await axios.get(`${BASE_URL}/api/users/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error reading user:", error);
  }
};

</script>
<template>
  <div class="users-container">
    <h1>Users Management</h1>
    <!-- form crate user -->
    <form @submit.prevent="createUsers" class="user-form">
      <div class="form-group">
        <label for="userName">Name:</label>
        <input 
          id="userName"
          v-model="newUser.name" 
          type="text" 
          placeholder="Enter user name"
          required
          class="form-input"
        >
      </div>
      <div class="form-group">
        <label for="userAvatar">Avatar URL:</label>
        <input 
          id="userAvatar"
          v-model="newUser.avatar" 
          type="url" 
          placeholder="Enter avatar URL"
          class="form-input"
        >
      </div>
      <button type="submit" class="submit-btn">Add User</button>
    </form>
    <button @click="fetchUsers" class="refresh-btn">Refresh Users</button>
    
    <div class="users-grid">
      <div v-for="user in users" :key="user.id" class="user-card">
        <img :src="user.avatar" :alt="user.name" class="user-avatar">
        <h3>{{ user.name }}</h3>
        <p>ID: {{ user.id }}</p>
        
        <div class="user-actions">
          <input 
            :value="user.name"
            @blur="e => updateUser(user.id, { name: e.target.value, avatar: user.avatar })"
            class="edit-input"
          >
          <button @click="deleteUser(user.id)" class="delete-btn">Delete</button>
        </div>
      </div>
    </div>
  </div>

</template>
<style scoped>
.users-container {
  padding: 20px;
}
.users-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
}
.user-card {
  border: 1px solid #ccc;
  padding: 10px;
  border-radius: 8px;
  text-align: center;
}
.user-avatar {
  width: 100px;
  height: 100px;
  border-radius: 50%;
}
.user-actions {
  margin-top: 10px;
}
.edit-input {
  width: 80%;
  padding: 5px;
  margin-right: 10px;
}
.create-btn, .refresh-btn, .delete-btn {
  padding: 8px 12px;
  margin: 5px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
.create-btn {
  background-color: #28a745;
  color: white;
}
.refresh-btn {
  background-color: #007bff;
  color: white;
}
.delete-btn {
  background-color: #dc3545;
  color: white;
}
.create-btn:hover, .refresh-btn:hover, .delete-btn:hover {
  opacity: 0.8;
}
</style>
