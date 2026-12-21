
<script setup>
import ProjectsSection from '@/component/ProjectsSection.vue';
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

const MODS = ref([
    {
        icon: "material-symbols-light:swords",
        title: "tappaa",
        description: "server-side pvp for the modern minecrafter",
        to: "https://diamonddevv.github.io/tappaa"
    },
    {
        icon: "material-symbols-light:apparel",
        title: "simple trims",
        description: "allow for the dynamic creation of armor trim materials without dealing with paletted permutations",
        to: "https://modrinth.com/mod/simple-trims"
    },
    {
        icon: "material-symbols-light:code-xml",
        title: "luafy",
        description: "powerful, simple scripting for minecraft",
        to: "https://github.com/diamonddevv/luafy2"
    }
])

const GAMES = ref([
    {
        icon: "material-symbols-light:payments",
        title: "NOT VERY CASH MONEY",
        description: "fast-paced roguelike where everything has a cost. made for yogscast's jingle jam 2024",
        to: "https://diamonddevv.itch.io/not-very-cash-money"
    },
    {
        icon: "material-symbols-light:sailing",
        title: "cap' itulate",
        description: "you are a drunken pirate, and you're under attack! made for yogscast's jingle jam 2025",
        to: "https://diamonddevv.itch.io/cap-itulate"
    },
    {
        icon: "material-symbols-light:book",
        title: "skittle",
        description: "simple, small, python pygame-ce/moderngl based game framework developed for my own use.",
        to: "https://github.com/diamonddevv/skittle"
    }
])

const OTHER = ref([
    {
        icon: "material-symbols-light:automation",
        title: "improvise-rov/astrid",
        description: "world championship MATE ROV control software for impROVise, during 2026 competition season.",
        to: "https://github.com/improvise-rov/astrid"
    },
    {
        icon: "material-symbols-light:language",
        title: "diamonddevv.github.io",
        description: "this page! built with vue, vite and nuxt.",
        to: "https://github.com/diamonddevv/diamonddevv.github.io"
    },
    {
        icon: "material-symbols-light:translate",
        title: "translations for various other projects",
        description: "puhun vähän suomea! en oo sujuva, mut käännän juttuja aina kun voin.",
    }
])

</script>


<template>

<UMain>
    <UPageHero
    title="hi, im fynn."
    description="tinkerer, game dev hobbyist and engineering nerd."

    :ui="{
        title: 'animate-fly-in',
        description: 'animate-fly-in',
    }"/>
    

    <USeparator />

    <UPageSection 
        icon="catppuccin:exe"

        title="i make things, and sometimes they work"
        description="engineering student at RGU, aberdeen, scotland"

        :links="[
            {
                label: 'Modrinth',
                to: 'https://modrinth.com/user/diamonddevv',
                icon: 'simple-icons:modrinth',
                color: 'primary'
            },
            {
                label: 'GitHub',
                to: 'https://github.com/diamonddevv',
                icon: 'simple-icons:github',
                color: 'primary'
            }
        ]"

        :features="[
            {
                icon: 'catppuccin:java-class',
                title: 'mods',
                description: 'i have made many game mods for minecraft using fabric, amassing thousands of downloads.'
            },
            {
                icon: 'catppuccin:zap',
                title: 'games',
                description: 'i have made a few games as passion projects, usually for gamejams.'
            },
            {
                icon: 'catppuccin:file',
                title: 'other stuff',
                description: 'other things i have made involve utilities for physical engineering projects.'
            }
        ]"

        :ui="{
            title: 'animate-fly-in',
            links: 'animate-fly-in',
            description: 'animate-fly-in',
            leadingIcon: 'animate-fly-in',
            features: 'animate-fly-in'
        }"
        >


    </UPageSection>

    <USeparator />

    <ProjectsSection title="mods" icon="catppuccin:java-class", :grid_items="MODS">

        <template #description>

            <p>
                i am a minecraft mod developer with projects amassing a total of 
                <span class="text-primary"> {{ TOTAL_MODRINTH_DOWNLOADS }} </span> 
                downloads, and counting!
                <br>
                my most notable are shown below.
            </p>
            
        </template>

    </ProjectsSection>
    
    <USeparator />

    <ProjectsSection title="games" icon="catppuccin:zap", :grid_items="GAMES">

        <template #description>

            <p>
                i have made a few small games as part of game jams such as GitHub Game Off or Yogscast's Jingle Jam, and sometimes just for fun!
            </p>
            
        </template>

    </ProjectsSection>
    
    <USeparator />

    <ProjectsSection title="other" icon="catppuccin:file", :grid_items="OTHER">

        <template #description>

            <p>
                i have made, contributed to and worked on various other things.
            </p>
            
        </template>

    </ProjectsSection>

</UMain>




</template>

<style scoped>

</style>