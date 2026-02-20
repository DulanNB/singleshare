<template>
  <div class="page-center">
    <div class="card auth-card">
      <h1 class="form-title">Welcome back</h1>
      <p class="form-subtitle">Sign in to your account to continue</p>

      <Transition name="fade">
        <div v-if="error" class="alert alert-error">{{ error }}</div>
      </Transition>

      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label class="form-label">Email</label>
          <input
            v-model="form.email"
            type="email"
            class="form-input"
            placeholder="you@example.com"
            required
            autocomplete="email"
          />
        </div>
        <div class="form-group">
          <label class="form-label">Password</label>
          <input
            v-model="form.password"
            type="password"
            class="form-input"
            placeholder="••••••••"
            required
            autocomplete="current-password"
          />
        </div>
        <button type="submit" class="btn btn-primary btn-full" :disabled="loading">
          <span v-if="loading" class="spinner"></span>
          <span>{{ loading ? 'Signing in...' : 'Sign In' }}</span>
        </button>
      </form>

      <p class="auth-link">
        Don't have an account? <NuxtLink to="/register">Register</NuxtLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'default' })

const router = useRouter()
const { login, isLoggedIn } = useAuth()

onMounted(() => {
  if (isLoggedIn()) router.push('/dashboard')
})

const form = reactive({ email: '', password: '' })
const error = ref('')
const loading = ref(false)

const handleLogin = async () => {
  error.value = ''
  loading.value = true
  try {
    await login(form.email, form.password)
    router.push('/dashboard')
  } catch (e: unknown) {
    error.value = (e as Error).message || 'Login failed.'
  } finally {
    loading.value = false
  }
}
</script>
