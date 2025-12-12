<template>
  <div>

    <form @submit.prevent="Register">
      <v-text-field v-model="input_username" label="Username"></v-text-field>
      <v-text-field v-model="input_password" label="Password"></v-text-field>
      <v-text-field v-model="input_password_repeat" label="Repeat Password"></v-text-field>
      <v-btn :loading="registerLoad" type="submit" class="bg-orange">Register</v-btn>
    </form>


  </div>

</template>

<script setup>

import {computed, ref} from "vue";
import router from "@/router/index.js";
import {useUserStore} from "@/stores/UserStorage.js";


const userStore = useUserStore();
var input_username = ref("")
var input_password = ref("")
var input_password_repeat = ref("")

var registerLoad = ref(false);

async function Register() {
  registerLoad.value = true;

  if (input_password.value != input_password_repeat.value) {
    //HATA ÜRET. ŞİFRELER UYUŞMUYOR
    console.log("ŞİFRELER UYUŞMUYOR")
    return;
  }

  await userStore.register(input_username.value, input_password.value);

  registerLoad.value = false;
}


</script>

<style lang="scss" scoped>


</style>
