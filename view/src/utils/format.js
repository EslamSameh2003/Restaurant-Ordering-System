export const money = (value) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(Number(value || 0))

export const errorMessage = (error) =>
  error?.response?.data?.message || error?.message || 'Something went wrong'

export const getCartItems = (cart) => cart?.cartItems || cart?.items || []
