<template>
  <div class="page-center">
    <div class="card auth-card">
      <h1 class="form-title">Create account</h1>
      <p class="form-subtitle">Join EcomApp and start managing your items</p>

      <Transition name="fade">
        <div v-if="error" class="alert alert-error">{{ error }}</div>
      </Transition>

      <form @submit.prevent="handleRegister">
        <div class="form-group">
          <label class="form-label">Full Name</label>
          <input
            v-model="form.name"
            type="text"
            class="form-input"
            placeholder="John Doe"
            required
            autocomplete="name"
          />
        </div>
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
          <label class="form-label">Password <span style="color:var(--text-muted);font-weight:400">(min. 6 characters)</span></label>
          <input
            v-model="form.password"
            type="password"
            class="form-input"
            placeholder="••••••••"
            required
            minlength="6"
            autocomplete="new-password"
          />
        </div>
        <button type="submit" class="btn btn-primary btn-full" :disabled="loading">
          <span v-if="loading" class="spinner"></span>
          <span>{{ loading ? 'Creating account...' : 'Create Account' }}</span>
        </button>
      </form>

      <p class="auth-link">
        Already have an account? <NuxtLink to="/login">Sign In</NuxtLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'default' })

const router = useRouter()
const { register, isLoggedIn } = useAuth()

onMounted(() => {
  if (isLoggedIn()) router.push('/dashboard')
})

const form = reactive({ name: '', email: '', password: '' })
const error = ref('')
const loading = ref(false)

const handleRegister = async () => {
  error.value = ''
  loading.value = true
  try {
    await register(form.name, form.email, form.password)
    router.push('/dashboard')
  } catch (e: unknown) {
    error.value = (e as Error).message || 'Registration failed.'
  } finally {
    loading.value = false
  }
}
</script>
