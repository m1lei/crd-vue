<template>
  <div v-if="(posts.length>0)">
    <h3>Список постов</h3>
    <transition-group name="listPostAnimation">
      <PostItem class="post" v-for="post in posts" :key="post.id" :post="post" @remove="$emit('remove', post)"> <!--итерируем полученные посты-->
      </PostItem>
    </transition-group>

  </div>
  <h2 v-else>
    Посты отсутствуют
  </h2>

</template>

<script>
import PostItem from "@/components/PostItem.vue";

export default {
  components: {PostItem},
  props: { //создаем пропс
    posts:{//описываем пропс который получим
      type:Array,
      required:true,
    },
  }
}
</script>

<style scoped>
.listPostAnimation-move,
.listPostAnimation-enter-active,
.listPostAnimation-leave-active{
  transition: all 0.5s ease;
}
.listPostAnimation-enter-from,
.listPostAnimation-leave-to{
    opacity: 0;
    transform: translateX(30px);
}

</style>