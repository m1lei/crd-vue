<template>
  <div>
      <button class="button">
        <slot></slot>
      </button>
  </div>
</template>

<script>
export default {
  name:'MyButton',
}
</script>

<style scoped>
.button{
  padding: 10px;
  border: 1px solid #1689a8;
  cursor: pointer;
  background: none;
  color: #0c4f62;
  width: 150px
}
.button:hover{
  background: #197f9b;
  color: white;
}
</style>