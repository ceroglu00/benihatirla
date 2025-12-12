<template>
  <!--  SORU -->
    <p class="font-weight-black mb-2 bg-amber text-white"> {{ suanki_soru.soru }} </p>

  <!--  CEVAPLAR-->

    <p @click="Cevapla('A')" class="cevap"  >A- {{ suanki_soru.A }}</p>
    <p @click="Cevapla('B')" class="cevap" >B- {{ suanki_soru.B }}</p>
    <p @click="Cevapla('C')"  class="cevap" >C- {{ suanki_soru.C }}</p>
<!--    <span @click="Cevapla('D')" class="cevap px-3 rounded" >D- {{-->
<!--        suanki_soru.C-->
<!--      }}</span>-->

  <p>{{tmp_seçilenCevap}}</p>

</template>

<script setup>

import {ref} from "vue";

var tmp_seçilenCevap = ref("");

var props = defineProps({
  suanki_soru: {
    type: Object,
    required: true,
    default: {soru:"Soru Yüklenemedi"},
  },
})

var emit = defineEmits(['doğruCevap','yanlışCevap'])


function Cevapla(seçilenCevap) {

  if (props.suanki_soru.dogru_cevap == seçilenCevap) {
    tmp_seçilenCevap.value = "Helal"
    emit('doğruCevap')
  } else {
    tmp_seçilenCevap.value = "Yazıklar olsun"
    emit('yanlışCevap')
  }



}


</script>


<style scoped>

.cevap {
  cursor: pointer;
}

.cevap:hover {
  background-color: aquamarine;
}

</style>
