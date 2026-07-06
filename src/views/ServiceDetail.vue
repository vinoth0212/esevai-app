<template>
    <h1 class="text-4xl font-bold text-center mt-5">Required Documents</h1>
    <div class="flex justify-center items-start mt-8" >
    <div class="w-full max-w-md bg-red-900 rounded-lg p-5 text-xl font-medium text-white">
    
    <h1 v-for="details in detail">{{ details }}</h1>
    </div>
    
    </div>
    <div class="flex justify-center mt-10">
    <button @click="back" class="bg-black text-white font-bold px-5 py-1 rounded-lg text-lg">Back</button>
    </div>
    
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

    const detail = ref([
        'Photo','Aadhar Card','Ration Card','Pan Card','Signature'
    ])
    const router = useRouter()
    function back(){
        localStorage.removeItem("token")
        router.push('/services')
    }

</script>