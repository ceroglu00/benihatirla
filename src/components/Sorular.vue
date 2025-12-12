<template>

  <div>
    <div class="text-center">

      <div v-if="sorularYükleniyor">
        <p class="mb-3">Sorular yükleniyor...</p>

        <div class="position-relative">
          <img class="rounded-xl" src="@/assets/recep.png" height="250" style="zoom:1.7">
          <v-progress-circular
            style="position: absolute; left: calc(50% - 65px)   ;top: 145px;"

            indeterminate size="100" width="10" color="white" bg-color="orange"></v-progress-circular>

        </div>


      </div>

      <soru v-else @doğruCevap="DoğruCevapSeçildi" @yanlışCevap="YanlışCevapSeçildi"
            :suanki_soru="sorular[suankiSoruIndex]">

      </soru>

      <p v-if="hakkı_bitti">{{ tmp_seçilenCevap }}</p>

      <div v-if="!sınavBitti">
        <v-btn @click="SıradakiSoru"
               v-if="hakkı_bitti"
               class="bg-green mt-3"
               style="text-transform: none; letter-spacing: normal"
               density="compact">Sıradaki Soru
        </v-btn>
      </div>

      <p v-if="sınavBitti">Sınav Bitti</p>


    </div>


    <!--    <v-btn :loading="sonuçlarYükleniyormu" @click="VeriÇek">yalandan</v-btn>-->

  </div>

</template>

<script setup>

import {onBeforeMount, onBeforeUpdate, onMounted, onUnmounted, onUpdated, reactive, ref} from "vue";
import Soru from "@/components/Soru.vue";
import axios from 'axios';
import _ from "underscore"

var sorular = reactive([
    {
      soru: "JavaScript nedir?",
      A: "Bir programlama dilidir.",
      B: "Bir işletim sistemidir.",
      C: "Bir kahve markasıdır.",
      dogru_cevap: "A",
    },
    {
      soru: "HTML ne işe yarar?",
      A: "Veritabanı yönetir.",
      B: "Web sayfası yapısını oluşturur.",
      C: "Oyun motorudur.",
      dogru_cevap: "B",
    },
    {
      soru: "CSS ne için kullanılır?",
      A: "Veri tabanı bağlantısı kurmak için.",
      B: "Web sayfasını stillendirmek için.",
      C: "Sunucu kurmak için.",
      dogru_cevap: "B",
    },
    {
      soru: "Python hangi alanda kullanılabilir?",
      A: "Veri analizi, yapay zeka ve web geliştirme.",
      B: "Sadece oyun geliştirme.",
      C: "Sadece mobil uygulama geliştirme.",
      dogru_cevap: "A",
    },
    {
      soru: "Git nedir?",
      A: "Bir sürüm kontrol sistemidir.",
      B: "Bir web tarayıcısıdır.",
      C: "Bir antivirüs programıdır.",
      dogru_cevap: "A",
    },
    {
      soru: "React hangi dil ile kullanılır?",
      A: "JavaScript",
      B: "Python",
      C: "C++",
      dogru_cevap: "A",
    },
    {
      soru: "Node.js nedir?",
      A: "JavaScript’in sunucu tarafında çalışmasını sağlayan platformdur.",
      B: "Bir CSS frameworküdür.",
      C: "Bir veritabanıdır.",
      dogru_cevap: "A",
    },
    {
      soru: "SQL ne işe yarar?",
      A: "Web sayfası tasarımı yapar.",
      B: "Veritabanlarıyla etkileşim kurar.",
      C: "Grafik çizer.",
      dogru_cevap: "B",
    },
    {
      soru: "API ne demektir?",
      A: "Kullanıcı arayüzü.",
      B: "Uygulamalar arası iletişimi sağlayan arayüz.",
      C: "Bir oyun motoru.",
      dogru_cevap: "B",
    },
    {
      soru: "Frontend geliştirme hangi teknolojileri kapsar?",
      A: "HTML, CSS, JavaScript",
      B: "Python, SQL, MongoDB",
      C: "C#, Java, C++",
      dogru_cevap: "A",
    },
    {
      soru: "Backend geliştirme genelde ne yapar?",
      A: "Kullanıcı arayüzünü tasarlar.",
      B: "Sunucu, veri tabanı ve iş mantığı kısmını yönetir.",
      C: "Sadece görsel tasarımla ilgilenir.",
      dogru_cevap: "B",
    },
    {
      soru: "JSON formatı ne işe yarar?",
      A: "Veri alışverişi için kullanılır.",
      B: "Sadece resim dosyası depolar.",
      C: "Bir programlama dilidir.",
      dogru_cevap: "A",
    },
    {
      soru: "Framework nedir?",
      A: "Hazır yapı ve kütüphaneler sağlayan geliştirme çatısıdır.",
      B: "Bir donanım parçasıdır.",
      C: "Bir oyun türüdür.",
      dogru_cevap: "A",
    },
    {
      soru: "Vue.js hangi tür teknolojidir?",
      A: "Bir JavaScript frameworküdür.",
      B: "Bir veritabanıdır.",
      C: "Bir mobil işletim sistemidir.",
      dogru_cevap: "A",
    },
    {
      soru: "Tailwind CSS ne işe yarar?",
      A: "Hazır CSS sınıflarıyla hızlı tasarım yapmayı sağlar.",
      B: "Veritabanı yönetir.",
      C: "Bir backend frameworküdür.",
      dogru_cevap: "A",
    },
    {
      soru: "TypeScript nedir?",
      A: "JavaScript’in tip kontrollü bir üst sürümüdür.",
      B: "Bir veritabanı dilidir.",
      C: "Bir grafik editörüdür.",
      dogru_cevap: "A",
    },
    {
      soru: "Firebase nedir?",
      A: "Google’ın sunduğu backend servisidir.",
      B: "Bir grafik kütüphanesidir.",
      C: "Bir oyun konsoludur.",
      dogru_cevap: "A",
    },
    {
      soru: "MongoDB hangi tür veritabanıdır?",
      A: "NoSQL veritabanıdır.",
      B: "SQL veritabanıdır.",
      C: "Bir dosya sistemidir.",
      dogru_cevap: "A",
    },
    {
      soru: "HTTP nedir?",
      A: "Web üzerinde veri iletim protokolüdür.",
      B: "Bir programlama dilidir.",
      C: "Bir web tarayıcısıdır.",
      dogru_cevap: "A",
    },
    {
      soru: "GitHub ne işe yarar?",
      A: "Projeleri depolamak ve versiyon kontrolü yapmak için kullanılır.",
      B: "Sadece video izlemek içindir.",
      C: "Bir sosyal medya platformudur.",
      dogru_cevap: "A",
    }
  ]
)
var suankiSoruIndex = ref(0);
var hakkı_bitti = ref(false);
var sınavBitti = ref(false);
var sonuç = reactive({
  doğru: 0,
  yanlış: 0,
})
var sorulmuşSorular = [0];
var maxSoruSayısı = 7;

var emit = defineEmits(['sınavBitti'])

var sorularYükleniyor = ref(false);

function SıradakiSoru() {

  suankiSoruIndex.value++;
  hakkı_bitti.value = false;
}

function DoğruCevapSeçildi() {


  YeniSoruÜret();
  //suankiSoruIndex.value++;
  sonuç.doğru++;
  SınavBittimi()
}

function YanlışCevapSeçildi() {

  YeniSoruÜret();
  //suankiSoruIndex.value++;
  sonuç.yanlış++;
  SınavBittimi()
}

function YeniSoruÜret() {
  // var uzunluk = sorular.value.length;
  // var nextIndex = 0;
  // var sonsuzFlag = uzunluk + 10000;
  // while(sorulmuşSorular.includes(nextIndex) && sonsuzFlag<10000){
  //   nextIndex = Math.floor(Math.random() * uzunluk);
  //   sonsuzFlag++;
  // }

  var nextIndex = RastgeleIndexUret();
  sorulmuşSorular.push(nextIndex);

  suankiSoruIndex.value = nextIndex;


  if (sorulmuşSorular.length > maxSoruSayısı) {
    // SINAVI BITIR AGAM
    suankiSoruIndex.value = sorular.value.length + 1;
  }
}

function RastgeleIndexUret() {
  var uzunluk = sorular.value.length; //SABIT
  var yeniIndex = Math.floor(Math.random() * uzunluk);
  if (sorulmuşSorular.includes(yeniIndex)) {
    RastgeleIndexUret();
  }
  console.log(yeniIndex);
  return yeniIndex;
}


function SınavBittimi() {
  if (suankiSoruIndex.value >= sorular.value.length) {
    // SınavBitti
    emit("sınavBitti", sonuç);
  }
}

onBeforeMount(async () => {
  //console.log("Veriler çekiliyor")
  await VeriÇek();
})


onMounted(() => {

})
onUpdated(() => {
  console.log("Updated")
})
onBeforeUpdate(() => {
  console.log("Before Update")
})
onUnmounted(() => {
  console.log("Unmounted")
})


async function VeriÇek() {

  sorularYükleniyor.value = true;

  sorular = [];

  // Burada sorular internetten alınacak
  //"https://the-trivia-api.com/v2/questions"

  var cevap = await axios.get("https://the-trivia-api.com/v2/questions")

  cevap.data.forEach((veri) => {
    // console.log(veri.question.text)

    var cevaplar = [];
    cevaplar.push(veri.correctAnswer)
    cevaplar.push(veri.incorrectAnswers[0])
    cevaplar.push(veri.incorrectAnswers[1])
    cevaplar = _.shuffle(cevaplar);


    var temp = {
      soru: veri.question.text,
      dogru_cevap: veri.correctAnswer,
      A: cevaplar[0],
      B: cevaplar[1],
      C: cevaplar[2],
    }

    sorular.push(temp);
  })


  setTimeout(()=>{
    sorularYükleniyor.value = false;
  },3000)

}

function Ağırİş_1() {
  return new Promise((resolve, reject) => {

    var rnd = Math.random();
    console.log(rnd)
    if (rnd > 0.5) {
      setTimeout(() => {
        //console.log("AĞIR İŞ BİTTİ")
        resolve("AĞIR İŞ_1 BİTTİ");
      }, 2000)
    } else {
      setTimeout(() => {
        //console.log("AĞIR İŞ BİTTİ")
        reject("HATAYLA KARŞILAŞTIM");
      }, 2000)
    }


  })
}

function Ağırİş_2() {
  return new Promise((resolve, reject) => {

    setTimeout(() => {
      console.log("AĞIR İŞ_2 BİTTİ")
      resolve("AĞIR İŞ_2 BİTTİ")
    }, 4000)
    // reject("HATAYLA KARŞILAŞTIM");
  })
}


</script>

<style scoped>


.custom_disable {
  pointer-events: none;
  user-select: none;
  color: rgba(128, 128, 128, 0.53);
}


.cevap[disable] {
  pointer-events: none;
  user-select: none;
  color: rgba(128, 128, 128, 0.53);
}


</style>
