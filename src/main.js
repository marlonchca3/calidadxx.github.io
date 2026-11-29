import { applyTheme, preferredTheme } from "./theme.js";
import { createApp } from "vue";
import App from "./App.vue";
import "../styles.css";

applyTheme(preferredTheme());

createApp(App).mount("#app");
