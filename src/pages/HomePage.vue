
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
const MODS_MARQUEE = ref([
    {
        src: "https://cdn.modrinth.com/data/XuOmlpzu/27c1e904d37d249529fbb81c5295d476902171b5.png",
        title: "tappaa"
    },
    {
        src: "https://cdn.modrinth.com/data/1HTMYuJn/4c02c8494b25839c0d0422cc434500b693ba8a19.png",
        title: "simple trims"
    },
    {
        src: "https://cdn.modrinth.com/data/3OjIiivw/79693d1e24f899d93e95e41b6e88d8bb85044100.png",
        title: "luafy",
    },
    {
        src: "https://cdn.modrinth.com/data/xLF168Wf/662ed0c0460f603535ebd7bce94763758803a572.png",
        title: "overloaded"
    }
])
const GAMES = ref([
    {
        icon: "material-symbols-light:payments",
        title: "NOT VERY CASH MONEY",
        description: "fast-paced roguelite where everything has a cost. survive the onslaught, avoid debt.",
        to: "https://diamonddevv.itch.io/not-very-cash-money",
        for: "yogscast's jingle jam 2024."
    },
    {
        icon: "material-symbols-light:sailing",
        title: "cap' itulate",
        description: "you are a drunken pirate, and your ship is under attack!",
        to: "https://diamonddevv.itch.io/cap-itulate",
        for: "yogscast's jingle jam 2025."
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
        description: "custom-built prototype ROV control software in python",
        to: "https://github.com/improvise-rov/astrid",
        for: "impROVise during MATE ROV competition season 2026. it took us to St. Johns, Canada, for the world championship!"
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
        }" />
    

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
            },
            {
                label: 'Support',
                to: 'https://ko-fi.com/diamonddevv/5',
                icon: 'simple-icons:kofi',
                color: 'secondary'
            }
        ]"

        :features="[
            {
                icon: 'material-symbols-light:waves',
                title: 'marine technology',
                description: 'i have participated in the MATE ROV competition for over 5 years, at ranger and pioneer levels.'
            },
            {
                icon: 'material-symbols-light:robot',
                title: 'robotics',
                description: 'beep boop! i love robotics, and i am studying for a masters degree in robotics and mechatronics engineering.'
            },
            {
                icon: 'iconoven:celtic-knot',
                title: 'scottish',
                description: 'i am very proud to be scottish. alba gu bràth!'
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

    <ProjectsSection title="mods" icon="catppuccin:java-class", :grid_items="MODS" :marquee_imgs="MODS_MARQUEE">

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