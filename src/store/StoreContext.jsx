import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { getProduct } from '../data/products'
import { FREE_SHIPPING_THRESHOLD, SHIPPING_COST } from '../data/site'
import { makeOrderId } from '../lib/format'

const STORAGE_KEY = 'milanoshoop-store-v1'
const StoreContext = createContext(null)

const loadState = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}
  } catch {
    return {}
  }
}

const itemKey = (id, size, color) => `${id}|${size}|${color}`

export function StoreProvider({ children }) {
  const saved = useMemo(loadState, [])

  const [cart, setCart] = useState(saved.cart ?? [])
  const [wishlist, setWishlist] = useState(saved.wishlist ?? [])
  const [accounts, setAccounts] = useState(saved.accounts ?? [])
  const [user, setUser] = useState(saved.user ?? null)
  const [orders, setOrders] = useState(saved.orders ?? [])
  const [toasts, setToasts] = useState([])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ cart, wishlist, accounts, user, orders }))
  }, [cart, wishlist, accounts, user, orders])

  const notify = useCallback((message, tone = 'gold') => {
    const id = `${Date.now()}-${Math.random()}`
    setToasts((list) => [...list, { id, message, tone }])
    window.setTimeout(() => {
      setToasts((list) => list.filter((t) => t.id !== id))
    }, 2800)
  }, [])

  const dismissToast = useCallback((id) => {
    setToasts((list) => list.filter((t) => t.id !== id))
  }, [])

  /* ---------------- سبد خرید ---------------- */

  const addToCart = useCallback(
    (product, { size, color, qty = 1 } = {}) => {
      if (!product) return
      const chosenSize = size || product.sizes[0]
      const chosenColor = color || product.colors[0]?.name
      if (!product.inStock) {
        notify('این محصول فعلاً ناموجود است', 'error')
        return
      }
      const key = itemKey(product.id, chosenSize, chosenColor)
      setCart((list) => {
        const found = list.find((item) => item.key === key)
        if (found) {
          return list.map((item) => (item.key === key ? { ...item, qty: item.qty + qty } : item))
        }
        return [...list, { key, id: product.id, size: chosenSize, color: chosenColor, qty }]
      })
      notify(`«${product.name}» به سبد خرید اضافه شد`)
    },
    [notify]
  )

  const removeFromCart = useCallback((key) => {
    setCart((list) => list.filter((item) => item.key !== key))
  }, [])

  const setQuantity = useCallback((key, qty) => {
    setCart((list) =>
      qty <= 0
        ? list.filter((item) => item.key !== key)
        : list.map((item) => (item.key === key ? { ...item, qty: Math.min(qty, 10) } : item))
    )
  }, [])

  const updateCartItem = useCallback((key, patch) => {
    setCart((list) => {
      const current = list.find((item) => item.key === key)
      if (!current) return list
      const next = { ...current, ...patch }
      const nextKey = itemKey(next.id, next.size, next.color)
      const clash = list.find((item) => item.key === nextKey && item.key !== key)
      if (clash) {
        return list
          .filter((item) => item.key !== key)
          .map((item) => (item.key === nextKey ? { ...item, qty: item.qty + next.qty } : item))
      }
      return list.map((item) => (item.key === key ? { ...next, key: nextKey } : item))
    })
  }, [])

  const clearCart = useCallback(() => setCart([]), [])

  /* ---------------- علاقه‌مندی ---------------- */

  const toggleWishlist = useCallback(
    (id) => {
      const product = getProduct(id)
      setWishlist((list) => {
        const exists = list.includes(id)
        if (exists) {
          notify('از علاقه‌مندی‌ها حذف شد', 'muted')
          return list.filter((item) => item !== id)
        }
        notify(`«${product?.name ?? 'محصول'}» به علاقه‌مندی‌ها اضافه شد`)
        return [...list, id]
      })
    },
    [notify]
  )

  const isWishlisted = useCallback((id) => wishlist.includes(id), [wishlist])

  /* ---------------- حساب کاربری ---------------- */

  const register = useCallback(
    ({ name, phone, password }) => {
      if (accounts.some((a) => a.phone === phone)) {
        return { ok: false, error: 'این شماره موبایل قبلاً ثبت شده است' }
      }
      const account = { name, phone, password }
      setAccounts((list) => [...list, account])
      setUser({ name, phone })
      notify(`خوش آمدید ${name}`)
      return { ok: true }
    },
    [accounts, notify]
  )

  const login = useCallback(
    ({ phone, password }) => {
      const account = accounts.find((a) => a.phone === phone)
      if (!account) return { ok: false, error: 'کاربری با این شماره یافت نشد' }
      if (account.password !== password) return { ok: false, error: 'رمز عبور نادرست است' }
      setUser({ name: account.name, phone: account.phone })
      notify(`خوش آمدید ${account.name}`)
      return { ok: true }
    },
    [accounts, notify]
  )

  const logout = useCallback(() => {
    setUser(null)
    notify('از حساب خود خارج شدید', 'muted')
  }, [notify])

  const updateProfile = useCallback(
    ({ name, email, address }) => {
      setUser((current) => (current ? { ...current, name, email, address } : current))
      setAccounts((list) => list.map((a) => (a.phone === user?.phone ? { ...a, name } : a)))
      notify('اطلاعات حساب به‌روزرسانی شد')
    },
    [notify, user]
  )

  /* ---------------- سفارش‌ها ---------------- */

  const placeOrder = useCallback(
    ({ customer, payment }) => {
      const order = {
        id: makeOrderId(),
        createdAt: new Date().toISOString(),
        customer,
        payment,
        items: cart.map((item) => {
          const product = getProduct(item.id)
          return {
            id: item.id,
            name: product?.name ?? '',
            image: product?.images?.[0] ?? '',
            size: item.size,
            color: item.color,
            qty: item.qty,
            price: product?.price ?? 0
          }
        }),
        totals: totalsSnapshot(cart),
        status: payment === 'cod' ? 'در انتظار تأیید' : 'پرداخت شده'
      }
      setOrders((list) => [order, ...list])
      setCart([])
      return order
    },
    [cart]
  )

  const totals = useMemo(() => totalsSnapshot(cart), [cart])

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart])

  const cartItems = useMemo(
    () =>
      cart
        .map((item) => ({ ...item, product: getProduct(item.id) }))
        .filter((item) => item.product),
    [cart]
  )

  const value = {
    cart,
    cartItems,
    cartCount,
    totals,
    addToCart,
    removeFromCart,
    setQuantity,
    updateCartItem,
    clearCart,
    wishlist,
    toggleWishlist,
    isWishlisted,
    user,
    accounts,
    login,
    register,
    logout,
    updateProfile,
    orders,
    placeOrder,
    toasts,
    notify,
    dismissToast
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

function totalsSnapshot(cart) {
  const items = cart
    .map((item) => ({ ...item, product: getProduct(item.id) }))
    .filter((item) => item.product)
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.qty, 0)
  const originalTotal = items.reduce(
    (sum, item) => sum + (item.product.oldPrice || item.product.price) * item.qty,
    0
  )
  const discount = originalTotal - subtotal
  const shipping = items.length === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST
  return {
    subtotal,
    originalTotal,
    discount,
    shipping,
    total: subtotal + shipping,
    freeShippingRemaining: Math.max(FREE_SHIPPING_THRESHOLD - subtotal, 0)
  }
}

export function useStore() {
  const context = useContext(StoreContext)
  if (!context) throw new Error('useStore must be used inside StoreProvider')
  return context
}
