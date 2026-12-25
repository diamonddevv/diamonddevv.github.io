<script setup>
import ShieldButton from '@/component/element/project/Shield.vue';


const props = defineProps({
    icon_url: String,
    title: String,
    tagline: String,
    badges: Array,
    links: Array
})

</script>

<template>
    <UPageHero class="-mt-25 -mb-15" :links="links" :ui="{
        links: '-mt-5'
    }">
        <template #title>
            <img 
            :src="props.icon_url"
            class="rounded-2xl size-32 ring-4 m-auto"
            />

            <p class="text-primary mt-5 mb-5">{{ props.title }}</p>
        </template>

        <template #description>
            <USeparator icon="catppuccin:java-class"/>

            <p class="text-primary text-xl font-light italic mt-5">{{ props.tagline }}</p>
            
            <br>
            <div class="flex-block max-w-fit max-h-6 m-auto">
                <ShieldButton 
                v-for="badge in props.badges"
                v-bind="badge"
                class="ml-1 mr-1"
                />
            </div>
            <br>
        </template>

    </UPageHero>
</template>