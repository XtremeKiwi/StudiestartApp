<script setup>
import {RouterLink} from "vue-router";
import {schoolOptions} from "@/SchoolOptionsListTest.js";

const optionList = schoolOptions
</script>

<template>
  <section class="schoolOptionContainer" v-for="option in optionList" :key="option.id" v-cloak>
    <RouterLink :to="option.router">
      <button>{{ option.school }}</button>
    </RouterLink>
  </section>
</template>