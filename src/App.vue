<script setup>

import { RouterView } from 'vue-router';
import PageFooter from './component/layout/PageFooter.vue';
import PageHeader from './component/layout/PageHeader.vue';
import { useHead } from '@nuxt/ui/runtime/vue/stubs/base.js';

useHead({
  title: "diamonddevv.github.io"
})

</script>

<template>
  <UApp>

    <PageHeader />
    <RouterView />
    <USeparator />
    <PageFooter />
    
  </UApp>
</template>

<style scoped></style>
