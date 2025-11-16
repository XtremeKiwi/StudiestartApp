<script setup lang="ts">
import HeaderPlain from "@/components/header and footer/HeaderPlain.vue";
import Footer from "@/components/header and footer/Footer.vue";
import SchoolOptions  from "@/components/SchoolOptions.vue";
import { RouterView} from 'vue-router'
</script>

<template class="app">
  <HeaderPlain />
  <SchoolOptions />
  <Footer />
  <RouterView />
</template>
