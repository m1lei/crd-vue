<template>
  <input :value="modelValue" @input="$emit('update:modelValue',$event.target.value)" class="input" type="text" >
</template>

<script>
export default {
  name:'MyInput',
  props:{
    modelValue: [String, Number],
  },

}
</script>

<style scoped>
.input{
  width: 90%;
  padding: 10px;
  border: 1px solid #1689a8;
}
</style>