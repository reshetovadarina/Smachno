<script setup>
import { useRouter } from 'vue-router'
import AddRecipeForm from '../components/AddRecipeForm.vue'

defineOptions({
  inheritAttrs: false
})

const props = defineProps({
  addRecipe: { type: Function, required: true },
  isAdding: { type: Boolean, default: false }
})

const router = useRouter()

const onAddRecipe = async (newRecipe) => {
  await props.addRecipe(newRecipe)
  router.push('/')
}
</script>

<template>
  <AddRecipeForm :is-submitting="isAdding" @add-recipe="onAddRecipe" @cancel="$router.push('/')" />
</template>
