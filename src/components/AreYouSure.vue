<template>

  <v-card>
    <v-card-title class="d-flex align-center">
      Are you sure?
      <v-spacer></v-spacer>
      <v-icon @click="emit('close')" size="xsmall" color="error">mdi-close</v-icon>
    </v-card-title>
    <v-divider></v-divider>
    <v-card-text>This cannot be undone</v-card-text>
    <v-divider></v-divider>
    <v-card-actions>
      <v-btn @click="emit('close')">Cancel</v-btn>
      <v-btn @click="logout" class="bg-green">Confirm</v-btn>
    </v-card-actions>
  </v-card>

</template>


<script setup>


import {useUserStore} from "@/stores/UserStorage.js";

const userStore = useUserStore();
var emit = defineEmits(["close"]);

function logout() {
  userStore.logout();
  emit('close')
}



</script>

<style scoped lang="scss">

</style>
