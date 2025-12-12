<template>
  <v-app>
    <v-main>

      <Header></Header>

      <router-view></router-view>

      <Footer></Footer>
    </v-main>

  </v-app>
</template>

<script setup>
//
import Header from "@/components/Header.vue";
import Footer from "@/components/Footer.vue";
import {useUserStore} from "@/stores/UserStorage.js";
import {onMounted} from "vue";


const userStore = useUserStore();

onMounted(()=>{
  userStore.autoLogin();
})

</script>
