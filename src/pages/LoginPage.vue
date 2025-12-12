<template >
  <div v-if="!userStore.isLoggedIn">

    <form @submit="userStore.login(input_username,input_password)">
      <v-text-field v-model="input_username" label="Username"></v-text-field>
      <v-text-field v-model="input_password" label="Password"></v-text-field>
      <v-btn type="submit" class="bg-green">Login</v-btn>
    </form>


  </div>
  <div v-else>
    <p>ZATEN LOGİNSİN</p>
  </div>

  <v-btn @click="userStore.test">TEST</v-btn>
</template>

<script setup>

import {computed, ref} from "vue";
import router from "@/router/index.js";
import {useUserStore} from "@/stores/UserStorage.js";


const userStore = useUserStore();
var input_username = ref("admin")
var input_password = ref("123")


</script>

<style lang="scss" scoped>



</style>
