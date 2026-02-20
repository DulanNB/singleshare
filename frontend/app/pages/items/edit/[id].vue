<template>
  <div class="page-container">
    <div class="page-header">
      <h1 class="page-title">Edit <span>Item</span></h1>
      <NuxtLink to="/items" class="btn btn-outline">← Back to Items</NuxtLink>
    </div>

    <div class="card form-card">
      <div v-if="loadingItem" style="text-align:center;padding:3rem">
        <span class="spinner" style="width:28px;height:28px;border-width:3px"></span>
      </div>

      <template v-else>
        <Transition name="fade">
          <div v-if="error" class="alert alert-error">{{ error }}</div>
        </Transition>
        <Transition name="fade">
          <div v-if="success" class="alert alert-success">{{ success }}</div>
        </Transition>

        <form @submit.prevent="handleUpdate">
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
            <button type="submit" class="btn btn-primary" :disabled="loading">
              <span v-if="loading" class="spinner"></span>
              <span>{{ loading ? 'Saving...' : 'Save Changes' }}</span>
            </button>
            <NuxtLink to="/items" class="btn btn-outline">Cancel</NuxtLink>
          </div>
        </form>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'default', middleware: 'auth' })

const route = useRoute()
const router = useRouter()
const { fetchItem, updateItem } = useItems()

const id = route.params.id as string
const form = reactive({ name: '', description: '', price: '' })
const loadingItem = ref(true)
const loading = ref(false)
const error = ref('')
const success = ref('')

onMounted(async () => {
  try {
    const data = await fetchItem(id)
    const item = data.item
    form.name = item.name
    form.description = item.description || ''
    form.price = String(item.price)
  } catch (e: unknown) {
    error.value = (e as Error).message || 'Failed to load item.'
  } finally {
    loadingItem.value = false
  }
})

const handleUpdate = async () => {
  error.value = ''
  success.value = ''
  loading.value = true
  try {
    await updateItem(id, {
      name: form.name,
      description: form.description,
      price: parseFloat(form.price),
    })
    success.value = 'Item updated successfully!'
    setTimeout(() => router.push('/items'), 1200)
  } catch (e: unknown) {
    error.value = (e as Error).message || 'Failed to update item.'
  } finally {
    loading.value = false
  }
}
</script>
