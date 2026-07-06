<template>
    <div class="min-h-screen bg-gray-100 flex justify-center items-center">
    <div class="w-full max-w-md bg-white rounded-lg px-10 py-5">
    <h1 class="text-4xl text-blue-700 font-bold text-center">Register</h1>
    <form @submit.prevent="register" class="flex flex-col gap-8 mt-8">
    <input type="text" placeholder="Enter Name" v-model.trim="name"
    class="border p-2">
    <input type="email" placeholder="Enter Email" v-model.trim="email"
    class="border p-2">
    <input type="password" placeholder="Enter Password" v-model.trim="password"
    class="border p-2">
    <button type="submit" class="bg-green-500 text-white font-bold p-3 rounded-2xl">Register</button>
    <p class="text-center">Already have an account?
        <RouterLink to="/login" class="text-blue-700 font-bold">Login</RouterLink>
    </p>
    </form>
    </div>
    </div>
</template>

<script setup>
import axios from 'axios';
import { ref } from 'vue';
import { useRouter } from 'vue-router';


const name = ref('')
const email = ref('')
const password = ref('')

const router = useRouter()

const register = async()=>{
    try{
        await axios.post('http://localhost:3000/users',{
            name:name.value,
            email:email.value,
            password:password.value
        })
        alert('Registered Successfully')
        router.push('/login')
    }catch(error){
        console.log(error)
    }
}
</script>