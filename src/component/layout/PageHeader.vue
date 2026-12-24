<template>

    <UHeader to="/">

        <template #title>
            <span class="inline-flex items-center gap-1">
            <img src="@/assets/img/ddv.png" class="max-h-8" />
            <p>diamonddevv</p>
            
            </span>
        </template>

        <template #right>    
            <UModal title="Contact" :close="{
                color: 'primary',
                variant: 'outline',
                class: 'rounded-full'
            }">
                <UButton icon="material-symbols-light:mail" variant="ghost"/>

                <template #body>
                    <p>
                        <UIcon name="simple-icons:discord" class="inline size-5"/>
                        <span class="text-lg text-primary"> Discord: </span>
                        <a class="text-lg text-muted" href="https://discord.com/users/602881465587466270"> @diamonddevv </a>
                    </p>
                </template>
            
            </UModal>        
            <UColorModeButton />
        </template>

    </UHeader> 

</template>