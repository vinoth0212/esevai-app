<template>
    <div class="bg-gray-100 min-h-screen flex justify-center items-center">
    <div class="w-full bg-white max-w-md rounded-lg p-5">
    <h1 class="text-center text-4xl font-bold text-blue-700">Login</h1>
    <form @submit.prevent="login">
    <div class="flex flex-col gap-8 mt-8">
    <input type="email" placeholder="E-Mail" v-model.trim="email" 
    class="border p-2">
    <input type="password" placeholder="Password" v-model.trim="password"
    class="border p-2">

    <button type="submit" class="bg-green-500 p-2 text-xl font-bold text-white rounded-lg">Login</button>
    <p class="text-center">Don't have an account?
        <RouterLink to="/register" class="text-blue-700 font-bold">Register</RouterLink>
    </p>
    
</div>
</form>
    </div>
    </div>
</template>

<script setup>
import axios from 'axios';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const email = ref('')
const password = ref('')

const router = useRouter()

const login = async()=>{
    try{
        const response = await axios.get(`http://localhost:3000/users?email=${email.value}&password=${password.value}`)
        console.log(response.data)
        if(response.data.length>0){
            alert('Login Successfully')
            localStorage.setItem("token","loggedIn")
            router.push('/services')
        }else{
            alert('Invalid Email or Password')
        }
    }catch(error){
        console.log(error)
    }
}
</script>