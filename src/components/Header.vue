<template>
  <v-app-bar>

    <v-app-bar-nav-icon
      class="hidden-md-and-up"
      @click="anaMenu=!anaMenu"
    ></v-app-bar-nav-icon>

    <v-app-bar-title>

      <router-link to="/" class="text-decoration-none text-black">
        <div class="d-flex align-center">
          <div class="d-inline hidden-sm-and-down">
            <img src="@/assets/logo.png" height="55"></img>
          </div>
          <span>
          QUICK QUIZ</span>


        </div>
      </router-link>

    </v-app-bar-title>

    <div class="hidden-sm-and-down">
      <v-btn>HOME</v-btn>
      <v-btn>PRODUCTS</v-btn>
      <v-btn>ABOUT</v-btn>
      <v-btn v-if="!userStore.isLoggedIn" class="bg-green">LOGIN</v-btn>
      <v-btn v-else class="bg-red">LOGOUT</v-btn>
    </div>
    <span id="userIcon" class="text-uppercase">
      <v-icon>mdi-account</v-icon>
      {{ userStore.userName }}</span>
  </v-app-bar>


  <v-navigation-drawer v-model="anaMenu" temporary
  >
    <v-list>
      <v-list-item>HOME</v-list-item>
      <v-list-item>PRODUCTS</v-list-item>
      <v-list-item>ABOUT</v-list-item>
      <v-list-item v-if="!userStore.isLoggedIn" to="/login" class="bg-green">LOGIN</v-list-item>
      <v-list-item v-if="!userStore.isLoggedIn" to="/register" class="bg-orange">REGISTER</v-list-item>

      <v-list-item @click="userStore.logout" v-else class="bg-red">LOGOUT</v-list-item>
    </v-list>
  </v-navigation-drawer>



  <v-menu
    open-on-hover
    v-if="userStore.isLoggedIn"
    activator="#userIcon"
    open-delay="0"
  >
    <v-list class="pa-0">
      <v-list-item prepend-icon="mdi-view-dashboard">
        Dashboard</v-list-item>
      <v-list-item prepend-icon="mdi-cog">Settings</v-list-item>
      <v-list-item @click="logoutConfirmDialog=true"  prepend-icon="mdi-logout" class="bg-red-accent-2">Logout</v-list-item>
    </v-list>
  </v-menu>

  <v-dialog
    v-model="logoutConfirmDialog" max-width="400px">
    <AreYouSure @close="logoutConfirmDialog=false"></AreYouSure>
  </v-dialog>


</template>

<script setup>

import {computed, ref} from "vue";
import router from "@/router/index.js";
import {useUserStore} from "@/stores/UserStorage.js";
import AreYouSure from "@/components/AreYouSure.vue";

const userStore = useUserStore();
var anaMenu = ref(false);
// var logoutConfirmDialog = ref(false);


</script>

<style lang="scss" scoped>

</style>
