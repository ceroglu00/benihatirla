import {defineStore} from "pinia";
import router from "@/router/index.js";
import {createClient} from '@supabase/supabase-js'
import {useToast} from "vue-toast-notification";

var supabaseUrl = "https://eypeyutajibpxuhjgncn.supabase.co"
var supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV5cGV5dXRhamlicHh1aGpnbmNuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU0ODkwMjQsImV4cCI6MjA4MTA2NTAyNH0.WkiScfuBnOMWYSuKEOcN6m06KUUQT6n5s3dJ0QWFzak"

const $toast = useToast({
  // position:"top-right"
})

const supabase = createClient(supabaseUrl, supabaseKey)

export const useUserStore = defineStore('userStore', {
  state: () => ({
    userName: null,
    isLoggedIn: false,
  }),
  actions: {
    login(input_username, input_password) {

      var user = {
        username: "admin",
        password: "123",
      }

      if (input_username == user.username && input_password == user.password) {
        // GİRİŞ BAŞARILI

        this.userName = input_username;
        this.isLoggedIn = true;
        localStorage.setItem("username", user.username)
        router.push("/game");
        console.log("Login Yapıldı")
      } else {
        //YANLIŞ İD-PW
        alert("YANLIŞ BİLGİLER");
        console.log("Yanlış Bilgi")
      }
    },
    logout() {

      this.userName = null;
      this.isLoggedIn = false;

      localStorage.removeItem("username");
      router.push("/");
      console.log("Logout Yapıldı")
    },
    autoLogin() {
      console.log("AutoLogin deneniyor...")
      var userName = localStorage.getItem("username");
      if (userName) {
        this.login(userName, "123");
        console.log("AutoLogin başarılı")
      } else {
        console.log("AutoLogin başarısız!!!")
      }
    },
    async register(input_username, input_password) {

       var result = await supabase.from("Users").insert(
          {
            username:input_username,
            password:input_password
          }
        )
        if (result.error == null) {
          console.log("KAYIT BAŞARILI: "+input_username)
          $toast.success("KAYIT BAŞARILI: "+input_username)
        }else{
          console.log(result.error.message);
          $toast.error(result.error.message)
        }
    }
  }
})



