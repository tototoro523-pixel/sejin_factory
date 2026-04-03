<template lang="">
  <div class="card card-body">
    <h2>About</h2>
    <!-- <p>요청 경로: {{ $route.fullPath }}</p> -->
    <p>요청 경로: {{ route.fullPath }}</p>
  </div>
</template>

<script>
// export default {
//   name: 'About',
//   created() {
//     console.log(this.$route);
//   },
// };

import { useRoute } from 'vue-router';
export default {
  name: 'About',
  setup() {
    const route = useRoute();
    console.log(route);
    return { route };
  },
};
</script>
<!--
<script setup>
import { useRoute } from 'vue-router';

const route = useRoute();
console.log(route);
</script>
-->
