<template>
  <div>
    <h3>Создание постов</h3>
    <div class="form" @submit.prevent>
      <my-input class="input" type="text" placeholder="Название" v-model="post.title" /><!-- двухсторонне связывание формы и знаяение в объекте post -->
      <my-input class="input" type="text" placeholder="Описание" v-model="post.body" />
      <my-button @click="createPost">Создать пост</my-button><!-- подписываемся на событие клик(при клике активируется функция) -->
    </div>
  </div>
</template>

<script>
import MyButton from "@/components/UI/MyButton.vue";

export default {
  components: {MyButton},
  data(){
    return{
      post:{title:'',body:''},//создаем объект поста(его значение связанно с формой)
    }
  },
  methods:{
    createPost(){//при создании нового поста активируется эта функция
      this.post.id = Date.now();//задаем id (просто набор цифр)
      this.$emit('create',this.post);//создаем пользовательское событие которое будет переданно в App.vue,Аргумент пост который здесб инициализиро
      this.post = {//создаем новый объект поста с обнуленным значением
        title:'',
        body:'',
      }
    }
  }
}
</script>

<style scoped>
.form{
  display: flex;
  flex-direction: column;
  gap: 14px;
}
</style>