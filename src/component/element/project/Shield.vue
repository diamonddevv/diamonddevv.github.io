<script setup>
import { ref } from 'vue';


const props = defineProps({
    label: String,
    icon: String,
    color: String,

    api_url: String,
    value_resolver: Function,
    interval: Number,
    resolve_at_end: Boolean
})

const value = ref()


if (props.value_resolver) {
    setInterval(async () => {
        fetch(props.api_url)
        .then(d => {
            if (d.ok) return d.json()
            else return null
        })
        .then(async d => {
            if (d == null) {
                value.value = null
                return
            }
            value.value = await props.value_resolver(d)
        })
    }, props.interval || 1000)
}

</script>

<template>
    <UBadge
    :icon="props.icon"

    class="button-bg-color"
    :style="{ '--bg-color-var': props.color }"
    >

    <template #default>
        <p v-if="resolve_at_end">
            {{ props.label }}
            <span v-if="value" class="font-bold"> {{ value }}</span>
        </p>
        <p v-else>
            <span v-if="value" class="font-bold">{{ value }} </span>
            {{ props.label }}
        </p>
    </template>


</UBadge>
</template>

<style lang="css" scoped>

.button-bg-color {
    background-color: var(--bg-color-var);
}

</style>