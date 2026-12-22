<script setup>

const props = defineProps({
    title: String,
    icon: String,
    grid_items: Object,
    marquee_imgs: Object
})

</script>


<template>

<UPageSection :title="title" :icon="icon" :ui="{
            title: 'animate-fly-in',
            links: 'animate-fly-in',
            description: 'animate-fly-in',
            leadingIcon: 'animate-fly-in'
        }">

    <template #description>
        <slot name="description"/>
    </template>

    <UPageGrid class="gap-4" :ui="{ base: 'animate-fly-in' }">
        <UPageCard 
        v-for="(item, index) in grid_items"
        :key="index"
        v-bind="item"
        #footer
        >
        <p v-if="item.for" class="text-xs text-muted">made for {{ item.for }}</p>


        </UPageCard>
    </UPageGrid>

    
    <UMarquee v-if="marquee_imgs" :ui="{ content: 'p-2' }">
        <img
        v-for="src in marquee_imgs"
        alt=""
        v-bind="src"
        class="rounded-2xl size-32 ring-4"
        >
    </UMarquee>



</UPageSection>


</template>