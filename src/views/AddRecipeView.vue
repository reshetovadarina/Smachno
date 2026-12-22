<script setup>
import { useRouter } from 'vue-router'
import { useRecipes } from '../composables/useRecipes.js'
import AddRecipeForm from '../components/AddRecipeForm.vue'

const router = useRouter()
const { addRecipe, isAdding } = useRecipes()

const onAddRecipe = async (newRecipe) => {
  await addRecipe(newRecipe)
  router.push('/')
}
</script>

<template>
  <AddRecipeForm :is-submitting="isAdding" @add-recipe="onAddRecipe" @cancel="router.push('/')" />
</template>
