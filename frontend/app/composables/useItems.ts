export function useItems() {
    const { get, post, put, del } = useApi()

    const fetchItems = () => get('/items', true)
    const fetchItem = (id: number | string) => get(`/items/${id}`, true)
    const createItem = (payload: Record<string, unknown>) => post('/items', payload, true)
    const updateItem = (id: number | string, payload: Record<string, unknown>) =>
        put(`/items/${id}`, payload, true)
    const deleteItem = (id: number | string) => del(`/items/${id}`, true)

    return { fetchItems, fetchItem, createItem, updateItem, deleteItem }
}
