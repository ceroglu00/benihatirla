<template>
  <h1 class="text-center ma-4">BENİ HATIRLAR MISIN?</h1>

  <Sorular v-if="!sınavBittimi" @sınavBitti="SınavBitti($event)"></Sorular>
  <div v-else>
    <SonuçEkranı></SonuçEkranı>
    <p>Doğru Cevap: {{ sonuç.doğru }}</p>
    <p>Yanlış Cevap: {{ sonuç.yanlış }}</p>
  </div>



</template>


<script setup>
import {ref} from "vue";

var sınavBittimi = ref(false);
var sonuç = ref({})

const userStore = useUserStore()
import Sorular from "@/components/Sorular.vue";
import SonuçEkranı from "@/components/SonuçEkranı.vue";
import {useUserStore} from "@/stores/UserStorage.js";

function SınavBitti(eventMesajı) {
  sınavBittimi.value = true
  sonuç.value = eventMesajı;
}

</script>


<style scoped>

</style>
