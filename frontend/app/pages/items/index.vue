<template>
  <div class="page-container">
    <div class="page-header">
      <h1 class="page-title">Items <span>Catalog</span></h1>
      <NuxtLink to="/items/create" class="btn btn-success">+ Add Item</NuxtLink>
    </div>

    <Transition name="fade">
      <div v-if="notification" class="alert alert-success">{{ notification }}</div>
    </Transition>

    <Transition name="fade">
      <div v-if="error" class="alert alert-error">{{ error }}</div>
    </Transition>

    <div v-if="loading" style="text-align:center;padding:4rem">
      <span class="spinner" style="width:32px;height:32px;border-width:3px"></span>
    </div>

    <div v-else-if="items.length === 0" class="empty-state">
      <div style="font-size:3rem;margin-bottom:1rem">📦</div>
      <h3>No items yet</h3>
      <p>Add your first item to get started</p>
      <NuxtLink to="/items/create" class="btn btn-primary" style="margin-top:1.25rem;display:inline-flex">+ Add Item</NuxtLink>
    </div>

    <div v-else class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Description</th>
            <th>Price</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in items" :key="item.id">
            <td style="color:var(--text-muted)">{{ item.id }}</td>
            <td style="font-weight:600">{{ item.name }}</td>
            <td style="color:var(--text-muted);max-width:250px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
              {{ item.description || '—' }}
            </td>
            <td><span class="price-badge">${{ Number(item.price).toFixed(2) }}</span></td>
            <td style="color:var(--text-muted)">{{ formatDate(item.created_at) }}</td>
            <td>
              <div class="td-actions">
                <NuxtLink :to="`/items/edit/${item.id}`" class="btn btn-outline btn-sm">Edit</NuxtLink>
                <button class="btn btn-danger btn-sm" @click="confirmDelete(item)">Delete</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Delete Confirmation Modal -->
    <div v-if="deleteTarget" class="modal-overlay" @click.self="deleteTarget = null">
      <div class="card" style="max-width:420px;width:90%">
        <h3 style="margin-bottom:0.75rem;font-size:1.15rem">Delete Item</h3>
        <p style="color:var(--text-muted);margin-bottom:1.5rem">
          Are you sure you want to delete <strong style="color:var(--text)">{{ deleteTarget.name }}</strong>? This action cannot be undone.
        </p>
        <div style="display:flex;gap:0.75rem;justify-content:flex-end">
          <button class="btn btn-outline" @click="deleteTarget = null">Cancel</button>
          <button class="btn btn-danger" :disabled="deleteLoading" @click="handleDelete">
            <span v-if="deleteLoading" class="spinner"></span>
            <span>{{ deleteLoading ? 'Deleting...' : 'Delete' }}</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'default', middleware: 'auth' })

const { fetchItems, deleteItem } = useItems()

interface Item {
  id: number
  name: string
  description: string
  price: number
  created_at: string
}

const items = ref<Item[]>([])
const loading = ref(true)
const error = ref('')
const notification = ref('')
const deleteTarget = ref<Item | null>(null)
const deleteLoading = ref(false)

const formatDate = (d: string) =>
  new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })

const loadItems = async () => {
  loading.value = true
  error.value = ''
  try {
    const data = await fetchItems()
    items.value = data.items || []
  } catch (e: unknown) {
    error.value = (e as Error).message || 'Failed to load items.'
  } finally {
    loading.value = false
  }
}

const confirmDelete = (item: Item) => {
  deleteTarget.value = item
}

const handleDelete = async () => {
  if (!deleteTarget.value) return
  deleteLoading.value = true
  try {
    await deleteItem(deleteTarget.value.id)
    notification.value = `"${deleteTarget.value.name}" deleted successfully.`
    deleteTarget.value = null
    await loadItems()
    setTimeout(() => (notification.value = ''), 3000)
  } catch (e: unknown) {
    error.value = (e as Error).message || 'Delete failed.'
    deleteTarget.value = null
  } finally {
    deleteLoading.value = false
  }
}

onMounted(loadItems)
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.65);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 200;
  backdrop-filter: blur(4px);
}
</style>
