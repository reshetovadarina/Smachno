<script setup>
import { useRouter } from 'vue-router'
import AddRecipeForm from '../components/AddRecipeForm.vue'

const props = defineProps({
  addRecipe: { type: Function, required: true }
})

const router = useRouter()

const onAddRecipe = (newRecipe) => {
  props.addRecipe(newRecipe)
  router.push('/')
}
</script>

<template>
  <AddRecipeForm @add-recipe="onAddRecipe" @cancel="$router.push('/')" />
</template>
