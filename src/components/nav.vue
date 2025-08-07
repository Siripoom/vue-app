<!-- create nav bar component -->
<script setup>

import { RouterLink } from 'vue-router'
</script>

<template>
  <nav class="navbar">
    <div class="nav-container">
      <!-- Logo/Brand -->
      <div class="nav-logo">
        <span @click="navigateToHome">MyApp</span>
      </div>
      
      <!-- Desktop Menu -->
      <ul class="nav-menu" :class="{ active: isActive }">
        <li class="nav-item">
         <RouterLink to='/'>Go to Home</RouterLink>
        </li>
        <li class="nav-item">
         <RouterLink to='/hello'>Go to Hello</RouterLink>
        </li>
        <li class="nav-item">
          <!-- with Params  -->
            <!-- <RouterLink to='/hello' :query="{ name: 'Siripoom' }">Go to Hello</RouterLink> -->
               <RouterLink to='/user'>Go to User CRUD</RouterLink>
        </li>
        <li class="nav-item">
          <!-- <a href="#" class="nav-link">Contact</a> -->
        </li>
      </ul>
    
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  background-color: #333;
  color: white;
  padding: 0;
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 60px;
}

.nav-logo {
  font-size: 1.5rem;
  font-weight: bold;
  cursor: pointer;
  transition: color 0.3s ease;
}

.nav-logo:hover {
  color: #007bff;
}

.nav-menu {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 30px;
}

.nav-item {
  margin: 0;
}

.nav-link {
  color: white;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
  padding: 10px 15px;
  border-radius: 5px;
}

.nav-link:hover {
  color: #007bff;
  background-color: rgba(255, 255, 255, 0.1);
}

.nav-toggle {
  display: none;
  flex-direction: column;
  cursor: pointer;
  padding: 5px;
}

.bar {
  width: 25px;
  height: 3px;
  background-color: white;
  margin: 3px 0;
  transition: 0.3s;
  border-radius: 3px;
}

/* Mobile Styles */
@media (max-width: 768px) {
  .nav-menu {
    position: fixed;
    left: -100%;
    top: 60px;
    flex-direction: column;
    background-color: #333;
    width: 100%;
    text-align: center;
    transition: 0.3s;
    gap: 0;
    padding: 20px 0;
  }

  .nav-menu.active {
    left: 0;
  }

  .nav-item {
    margin: 10px 0;
  }

  .nav-toggle {
    display: flex;
  }

  .nav-toggle.active .bar:nth-child(2) {
    opacity: 0;
  }

  .nav-toggle.active .bar:nth-child(1) {
    transform: translateY(8px) rotate(45deg);
  }

  .nav-toggle.active .bar:nth-child(3) {
    transform: translateY(-8px) rotate(-45deg);
  }
}
</style>
