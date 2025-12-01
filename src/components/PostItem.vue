<template>
  <div class="post">
    <div>
      <div>{{post.id}}</div>
      <div><strong>Название:</strong>{{post.title}} </div>
      <div><strong>Описание:</strong>{{post.body}} </div>
    </div>
    <div class="post_delete">
      <my-button @click="$emit('remove',post)">удалить пост</my-button><!-- отправляем пост который хотим удалить в род компонент -->
    </div>
  </div>

</template>

<script>
import MyButton from "@/components/UI/MyButton.vue";

export default {
  components: {MyButton},
  props:{//получаем отдельный пост
    post:{
      type:Object,
      required:true,
    }
  }
}
</script>

<style scoped>
.post{
  border: 2px solid #1689a8;
  padding: 10px;
  margin-top: 15px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>