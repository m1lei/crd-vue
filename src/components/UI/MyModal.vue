<template>
  <div class="dialog" v-if="show === true" @click="hiddendialog">
    <div @click.stop class="dialogItem">
      <slot></slot>
    </div>
  </div>
</template>

<script>
export default {
  name:'myModal',
  props:{//должны получать пропс Boolean, для того чтобы определить показывать модальное окно или нет
    show:{
      type:Boolean,
      default:false,//по дефолту оно не показывается
    }
  },
  methods:{
    hiddendialog(){
      this.$emit('hiddenDialog',false)//отправляем событие в родительский компонент
    }
  }
}
</script>

<style scoped>
.dialog{
  display: flex;
  align-items: center;
  justify-content: center;
  position: fixed;
  background-color: rgba(0, 0, 0, 0.35);
  top: 0;
  bottom: 0;
  margin: 0;
  right: 0;
  width: 100%;
}
.dialogItem{
  background: white;
  padding: 15px;
  border-radius: 10px;
  width: 400px;
  margin-bottom: 100px;
}
</style>