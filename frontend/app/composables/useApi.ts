const API_BASE = 'http://localhost:5001/api'

export function useApi() {
    const getToken = (): string | null => {
        if (import.meta.client) {
            return localStorage.getItem('auth_token')
        }
        return null
    }

    const request = async (
        method: string,
        endpoint: string,
        body?: object,
        requireAuth = false
    ) => {
        const headers: Record<string, string> = {
            'Content-Type': 'application/json',
        }

        if (requireAuth) {
            const token = getToken()
            if (!token) throw new Error('Not authenticated')
            headers['Authorization'] = `Bearer ${token}`
        }

        const response = await fetch(`${API_BASE}${endpoint}`, {
            method,
            headers,
            body: body ? JSON.stringify(body) : undefined,
        })

        const data = await response.json()

        if (!response.ok) {
            const msg = data.message || data.errors?.[0]?.msg || 'Request failed'
            throw new Error(msg)
        }

        return data
    }

    return {
        get: (endpoint: string, auth = false) => request('GET', endpoint, undefined, auth),
        post: (endpoint: string, body: object, auth = false) => request('POST', endpoint, body, auth),
        put: (endpoint: string, body: object, auth = false) => request('PUT', endpoint, body, auth),
        del: (endpoint: string, auth = false) => request('DELETE', endpoint, undefined, auth),
        getToken,
    }
}
