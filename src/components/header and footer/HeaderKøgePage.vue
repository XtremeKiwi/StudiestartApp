<script setup lang="ts">
import {køgeData} from "@/KøgeOptions";
import {RouterLink} from "vue-router";
import { ref} from "vue";

const options = køgeData
const isDropdownVisible = ref(false)

function burgerMenuTest() {
  isDropdownVisible.value = !isDropdownVisible.value
}
</script>

<template>
  <section class="header-background-køge">
    <RouterLink to="/Koege">
      <div class="header-school-name">
        <h1>Zealand</h1>
        <p>Køge</p>
      </div>
    </RouterLink>

    <div class="header-burger-menu">
      <img src="/src/assets/imgs/Menu.png" @click="burgerMenuTest" alt="Burger Menu">
      <div class="køge-dropdown-container" v-show="isDropdownVisible">
        <a href="https://moodle.zealand.dk/login/index.php" target="_blank"> <h3>Moodle</h3> </a>
        <a href="https://www.zealand.dk/" target="_blank"> <h3>Zealand</h3> </a>
        <a href="https://europe.wiseflow.net/login" target="_blank"> <h3>Wiseflow</h3> </a>
        <a href="https://cloud.timeedit.net/zealand/web/3/" target="_blank"> <h3>Skema</h3> </a>

        <div class="køge-dropdown-gap"></div>

        <RouterLink to="/Koege"><h3>Overblik</h3></RouterLink>
        <div v-for="option in options" :key="option.id">
          <RouterLink :to=option.router>
            <h3>{{option.name}}</h3>
          </RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>