<template>
  <div class="page-container">
    <div class="page-header">
      <h1 class="page-title">Add <span>New Item</span></h1>
      <NuxtLink to="/items" class="btn btn-outline">← Back to Items</NuxtLink>
    </div>

    <div class="card form-card">
      <Transition name="fade">
        <div v-if="error" class="alert alert-error">{{ error }}</div>
      </Transition>

      <form @submit.prevent="handleCreate">
        <div class="form-group">
          <label class="form-label">Item Name *</label>
          <input v-model="form.name" type="text" class="form-input" placeholder="e.g. Wireless Headphones" required />
        </div>
        <div class="form-group">
          <label class="form-label">Description</label>
          <textarea v-model="form.description" class="form-textarea" placeholder="Describe your item..."></textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Price ($) *</label>
          <input v-model="form.price" type="number" step="0.01" min="0" class="form-input" placeholder="0.00" required />
        </div>
        <div class="form-actions">
          <button type="submit" class="btn btn-success" :disabled="loading">
            <span v-if="loading" class="spinner"></span>
            <span>{{ loading ? 'Creating...' : 'Create Item' }}</span>
          </button>
          <NuxtLink to="/items" class="btn btn-outline">Cancel</NuxtLink>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'default', middleware: 'auth' })

const router = useRouter()
const { createItem } = useItems()

const form = reactive({ name: '', description: '', price: '' })
const error = ref('')
const loading = ref(false)

const handleCreate = async () => {
  error.value = ''
  loading.value = true
  try {
    await createItem({
      name: form.name,
      description: form.description,
      price: parseFloat(form.price),
    })
    router.push('/items')
  } catch (e: unknown) {
    error.value = (e as Error).message || 'Failed to create item.'
  } finally {
    loading.value = false
  }
}
</script>
