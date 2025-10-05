import { createApp } from "vue";
import App from "./App.vue";
import "./style.css";
import AOS from "aos";
import "aos/dist/aos.css";
import router from "./router";

const app = createApp(App);
app.use(router);
app.mount("#app");

AOS.init({
    duration: 400,
    once: true,
    offset: 100,
    disable: "mobile",
});
