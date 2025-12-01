<template>
  <div>
    <select class="select" :value="modelValue" @change="$emit('update:modelValue',$event.target.value)">
      <option value="">Фильтрация</option>
      <option value="title">По названию</option>
      <option value="body">По описанию</option>
    </select>
  </div>
</template>

<script>
export default {
  name:'mySelect',
  props:{
    modelValue:{
      type:String
    }
  }
}
</script>

<style scoped>
.select{
  padding: 10px;
  border: 1px solid #1689a8;
  cursor: pointer;
  background: none;
  color: #0c4f62;
}
</style>