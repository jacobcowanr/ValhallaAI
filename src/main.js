import { mount } from "svelte";
import App from "./App.svelte";

const target = document.getElementById("app");
if (!target) {
  throw new Error('index.html is missing the <div id="app"> mount point');
}

const app = mount(App, { target });

export default app;
