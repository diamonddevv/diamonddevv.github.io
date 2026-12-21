<script setup>

const props = defineProps({
    title: String,
    icon: String,
    grid_items: Object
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

    <UPageGrid class="gap-4" 
    :ui="{
            base: 'animate-fly-in'
        }">
            <UPageCard 
            v-for="(item, index) in grid_items"
            :key="index"
            v-bind="item"
            />
        </UPageGrid>

</UPageSection>


</template>