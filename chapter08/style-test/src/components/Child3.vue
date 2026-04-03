<template>
  <!-- <div class="child"> -->
  <!-- <div class="child"> -->
  <div :class="$style.child">
    <h2>Child3</h2>
  </div>
</template>
<script>
export default {
  name: 'Child3',
  // 이건 나중 module 할 때
  computed() {
    console.log(this.$style);
  },
};
</script>
<style module>
/* <style scoped> */
.child {
  background-color: orange;
  border: solid 1px black;
  margin: 1.5em;
  padding: 1em;
}
</style>
