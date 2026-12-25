<script setup>
import ProjectHero from '@/component/element/project/ProjectHero.vue';


async function getVersion(d) {
    if (d == null) return null

    return await fetch(`https://api.modrinth.com/v2/version/${d.versions[0]}`)
    .then(d => d.json())
    .then(d => d.version_number + " for " + d.game_versions[0])
}

</script>

<template>
    <ProjectHero
    icon_url="https://cdn.modrinth.com/data/XuOmlpzu/27c1e904d37d249529fbb81c5295d476902171b5.png"
    title="tappaa"
    tagline="server side pvp for the modern minecrafter"
    :badges="[{
        label: 'downloads',
        icon: 'simple-icons:modrinth',
        color: '#00AF5C',

        api_url: 'https://api.modrinth.com/v2/project/XuOmlpzu',
        value_resolver: d => d.downloads
    },
    {
        label: 'requires fabric api',
        icon: 'file-icons:fabric',
        color: '#d7d0b7',
    },
    {
        label: 'version',
        icon: 'simple-icons:modrinth',
        color: '#00AF5C',

        api_url: 'https://api.modrinth.com/v2/project/XuOmlpzu',
        value_resolver: getVersion,
        resolve_at_end: true
    }]":links="[
        {
            icon: 'simple-icons:modrinth',
            variant: 'ghost',
            to: 'https://modrinth.com/project/XuOmlpzu'
        },
        {
            icon: 'simple-icons:github',
            variant: 'ghost',
            to: 'https://github.com/diamonddevv/tappaa'
        }
    ]"
    />


    <p class="italic text-center text-xs">page work in progress</p>
</template>