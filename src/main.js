import { createApp } from 'vue'
import App from './App.vue'
import myButton from "@/components/UI/MyButton.vue";
import myInput from "@/components/UI/MyInput.vue";
import myModal from "@/components/UI/MyModal.vue";
import myselect from "@/components/UI/Myselect.vue";

const app = createApp(App);

app.component("my-button",myButton);
app.component('my-input',myInput);
app.component('my-modal',myModal);
app.component('mySelect', myselect)


app.mount('#app')
