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
    icon_url="https://cdn.modrinth.com/data/1HTMYuJn/4c02c8494b25839c0d0422cc434500b693ba8a19.png"
    title="simple trims"
    tagline="armor trims, made easier and jankier"
    :badges="[{
        label: 'downloads',
        icon: 'simple-icons:modrinth',
        color: '#00AF5C',

        api_url: 'https://api.modrinth.com/v2/project/1HTMYuJn',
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

        api_url: 'https://api.modrinth.com/v2/project/1HTMYuJn',
        value_resolver: getVersion,
        resolve_at_end: true
    }]"
    :links="[
        {
            icon: 'simple-icons:modrinth',
            variant: 'ghost',
            to: 'https://modrinth.com/project/1HTMYuJn'
        },
        {
            icon: 'simple-icons:github',
            variant: 'ghost',
            to: 'https://github.com/diamonddevv/simple-trims'
        }
    ]"
    />

    
    <p class="italic text-center text-xs">page work in progress</p>
    <br>
    
</template>