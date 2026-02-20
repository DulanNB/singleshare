<template>
  <div>
    <nav v-if="showNav" class="navbar">
      <NuxtLink to="/dashboard" class="navbar-brand">⚡ EcomApp</NuxtLink>
      <div class="navbar-links">
        <NuxtLink to="/dashboard" class="nav-link">Dashboard</NuxtLink>
        <NuxtLink to="/items" class="nav-link">Items</NuxtLink>
        <button class="nav-btn-logout" @click="handleLogout">Logout</button>
      </div>
    </nav>
    <slot />
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const router = useRouter()
const { isLoggedIn, logout } = useAuth()

const showNav = computed(() => {
  const publicRoutes = ['/login', '/register']
  return !publicRoutes.includes(route.path) && isLoggedIn()
})

const handleLogout = () => {
  logout()
  router.push('/login')
}
</script>
