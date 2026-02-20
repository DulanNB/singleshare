export function useAuth() {
    const { post, getToken } = useApi()

    const isLoggedIn = (): boolean => {
        if (import.meta.client) {
            return !!localStorage.getItem('auth_token')
        }
        return false
    }

    const getUser = () => {
        if (import.meta.client) {
            const u = localStorage.getItem('auth_user')
            return u ? JSON.parse(u) : null
        }
        return null
    }

    const login = async (email: string, password: string) => {
        const data = await post('/auth/login', { email, password })
        if (import.meta.client) {
            localStorage.setItem('auth_token', data.token)
            localStorage.setItem('auth_user', JSON.stringify(data.user))
        }
        return data
    }

    const register = async (name: string, email: string, password: string) => {
        const data = await post('/auth/register', { name, email, password })
        if (import.meta.client) {
            localStorage.setItem('auth_token', data.token)
            localStorage.setItem('auth_user', JSON.stringify(data.user))
        }
        return data
    }

    const logout = () => {
        if (import.meta.client) {
            localStorage.removeItem('auth_token')
            localStorage.removeItem('auth_user')
        }
    }

    return { isLoggedIn, getUser, login, register, logout, getToken }
}
