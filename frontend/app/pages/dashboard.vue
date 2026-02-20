<template>
  <div class="page-container">
    <div class="page-header">
      <h1 class="page-title">Dashboard <span>✦</span></h1>
    </div>

    <div class="alert alert-info" style="margin-bottom:2rem">
      👋 Welcome back, <strong>{{ user?.name || 'User' }}</strong>!
      You are logged in as <strong>{{ user?.email }}</strong>.
    </div>

    <div class="stats-grid">
      <div class="stat-card">
        <span class="stat-label">Total Items</span>
        <span class="stat-value" style="color:var(--primary-light)">{{ itemCount }}</span>
      </div>
      <div class="stat-card">
        <span class="stat-label">Status</span>
        <span class="stat-value" style="color:var(--success);font-size:1.1rem">● Active</span>
      </div>
      <div class="stat-card">
        <span class="stat-label">Account</span>
        <span class="stat-value" style="font-size:1rem;color:var(--text-muted)">{{ user?.email }}</span>
      </div>
    </div>

    <div class="card">
      <h2 style="font-size:1.1rem;font-weight:700;margin-bottom:1rem">Quick Actions</h2>
      <div style="display:flex;gap:1rem;flex-wrap:wrap">
        <NuxtLink to="/items" class="btn btn-primary">📦 View All Items</NuxtLink>
        <NuxtLink to="/items/create" class="btn btn-success">+ Add New Item</NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'default', middleware: 'auth' })

const { getUser } = useAuth()
const { fetchItems } = useItems()

const user = ref(getUser())
const itemCount = ref(0)

onMounted(async () => {
  try {
    const data = await fetchItems()
    itemCount.value = data.items?.length || 0
  } catch {}
})
</script>
