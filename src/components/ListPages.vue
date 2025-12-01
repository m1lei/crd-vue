<template>
  <div class="ulList" >
    <div
        v-for="pag in allPage"
        :key="pag"
        @click="$emit('update:currentPage',pag)"
        class="page">
        {{pag}}
    </div>
  </div>
</template>

<script>
export default {
  props:{
    currentPage:{//текущая страница
      type:Number
    },
    page:{//сколько постов на одной странице
      type:Number
    },
    totalPost:{
      type:Number//сколько всего постов
    }
  },
  computed:{
    allPage(){
      return Math.ceil(this.totalPost / this.page)//определяем кол-во страниц
    }
  }
}
</script>

<style scoped>
.ulList{
  display: flex;
  justify-content: center;
  gap: 10px;
}
.page{
  font-size: 15px;
  margin-top:10px ;
  border: 1px solid #1689a8;
  padding: 10px;
  transition: all 0.5s;
}
.page:hover{
  transform: translateY(-5px);
  background: #207f9a;
  color: white;
}
</style>