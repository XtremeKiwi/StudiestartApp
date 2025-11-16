<script setup>
import {køgeData} from "@/KøgeOptions.js";
import {RouterLink} from "vue-router";


const menu = køgeData

</script>
<template>
  <section class="menuOptionContainer" v-for="option in menu" :key="option.id" v-cloak>
    <RouterLink :to=option.router>
      <div class="school-menu">
        <img :src="option.img" :alt="option.name">
        <div class="school-menu-gradient">
          <h2>{{option.name}}</h2>
        </div>
      </div>
    </RouterLink>
  </section>

</template>