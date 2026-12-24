<script setup lang="ts">
import ScotlandFlag from '../element/ScotlandFlag.vue';
</script>



<template>

    <UFooter>
        <template #left>
            <p class="text-muted text-sm">
                made in <ScotlandFlag /> with <3
            </p>
        </template>


        <template #right>

            <UButton 
            icon="simple-icons:kofi"
            color="neutral"
            variant="ghost"
            to="https://ko-fi.com/diamonddevv/5"
            />

            <UButton 
            icon="simple-icons:github"
            color="neutral"
            variant="ghost"
            to="https://github.com/diamonddevv/diamonddevv.github.io/"
            />

        </template>

    </UFooter>

</template>