import { createContext, useContext, useEffect, useState } from 'react'
import { cartService } from '../services/apiServices.js'
import { useAuth } from './AuthContext.jsx'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const { isAuthenticated } = useAuth()
  const [cart, setCart] = useState(null)
  const [loading, setLoading] = useState(false)

  const refresh = async () => {
    if (!isAuthenticated) {
      setCart(null)
      return
    }
    setLoading(true)
    try {
      const { data } = await cartService.get()
      setCart(data)
    } catch (error) {
      if (error.response?.status === 404) setCart({ cartItems: [] })
      else setCart(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { refresh() }, [isAuthenticated])

  const add = async (foodID, quantity = 1) => {
    await cartService.add(foodID, quantity)
    await refresh()
  }
  const update = async (foodID, quantity) => {
    await cartService.update(foodID, quantity)
    await refresh()
  }
  const remove = async (foodID) => {
    await cartService.remove(foodID)
    await refresh()
  }
  const clear = async () => {
    await cartService.clear()
    await refresh()
  }

  const items = cart?.cartItems || []
  const count = items.reduce((sum, item) => sum + Number(item.quantity || 0), 0)
  const subtotal = items.reduce((sum, item) => sum + Number(item.food?.price || 0) * Number(item.quantity || 0), 0)

  return (
    <CartContext.Provider value={{ cart, items, count, subtotal, loading, refresh, add, update, remove, clear }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
