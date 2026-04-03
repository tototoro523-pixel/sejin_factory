<template>
  <!-- <li><input type="checkbox" v-model="checked" /> 옵션1</li> -->
  <li><input type="checkbox" :checked="checked" />{{ id }} - {{ name }}</li>
</template>
<script>
export default {
  name: 'CheckboxItem',
  //   data() {
  //     return {
  //       checked: false,
  //     };
  //   },

  //   props: ['name', 'checked'], // 속성을 배열로 정리
  props: {
    id: [Number, String], // Number 또는 String 타입
    name: String, // String 타입
    checked: {
      type: Boolean, // Boolean 타입
      required: false, // 옵션
      default: false, // 생략 시 기본 값은 false
    },
  },
};
</script>
