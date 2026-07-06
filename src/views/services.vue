<template>
    <h1 class="text-4xl text-center font-bold text-red-800 mt-5">Services</h1>
    <div class="grid grid-cols-4 gap-5 mt-10 p-5">
    <div v-for="service in services" :key="service.id" class="bg-amber-200">
        <RouterLink :to="`/services/${service.id}`">
        <h1 class="text-2xl font-medium p-5">{{ service.name }}</h1>
        </RouterLink>
    </div>
    </div>
    
</template>

<script setup>
import { ref } from 'vue';


    const services = ref([
  { id: 1, name: 'Aadhar Services' },
  { id: 2, name: 'Pan Services' },
  { id: 3, name: 'Community Certificate' },
  { id: 4, name: 'Income Certificate' },
  { id: 5, name: 'Nativity Certificate' },
  { id: 6, name: 'OBC Certificate' },
  { id: 7, name: 'Ration Card Services' },
  { id: 8, name: 'Mobile Recharge' },
  { id: 9, name: 'Govt Exam Services' },
  { id: 10, name: 'Money Transfer' },
  { id: 11, name: 'Online EC' },
  { id: 12, name: 'Online Patta' }
])
</script>