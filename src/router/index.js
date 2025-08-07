import { createRouter, createWebHistory } from "vue-router";
import Hello from "../views/Hello.vue";
import Home from "../views/Home.vue";
import User from "../views/Users.vue"


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "Home",
      component: Home,
    },
    {
      path: "/hello",
      name: "Hello",
      component: Hello,
    },
    {
      path: '/user',
      name: 'User',
      component: User
    },
    {
      // path ระบุว่าจะให้เข้าผ่าน path ไหน
      // name เป็นการระบุชื่อ path ของ Component
      // component or page(views) เป้น component ที่จะเรียกใช้ใน path นั้น
    },
    // {
    //   path: "/about", // path = '/about'
    //   name: "about", // path name = 'about'
    //   component: AboutView, // component ของหน้านั้น
    // },
  ],
});

export default router;
