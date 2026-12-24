<script setup>

import { ref } from 'vue';

const MODRINTH_USER_ID = "LxPe44D3"
const MODRINTH_API_ENDPOINT = `https://api.modrinth.com/v2/user/${MODRINTH_USER_ID}/projects`

const TOTAL_MODRINTH_DOWNLOADS = ref("[loading..]")

function getModrinthDownloads() {
    fetch(MODRINTH_API_ENDPOINT)
    .then(
        d => d.json()
    )
    .then(
        data => {
            let downloads = 0
            for (let idx in data) {
                downloads += data[idx].downloads
            }
            TOTAL_MODRINTH_DOWNLOADS.value = downloads.toLocaleString()
        }
    )
}
getModrinthDownloads()

</script>

<template>
    <span class="text-primary"> {{ TOTAL_MODRINTH_DOWNLOADS }} </span> 
</template>