export interface User {
  id: string
  email: string
  name: string
  role: string
  phone?: string
  isBlocked: boolean
  createdAt: Date
}

export interface Product {
  id: string
  title: string
  description: string
  price: number
  image: string
  createdAt: Date
  updatedAt: Date
}

export interface CartItem {
  id: string
  productId: string
  product: Product
  quantity: number
  userId: string
}

export interface Order {
  id: string
  userId: string
  user: User
  items: CartItem[]
  total: number
  status: "pending" | "confirmed" | "delivered" | "cancelled"
  createdAt: Date
  deliveryAddress: string
}

export type UserRole = "buyer" | "producer" | "admin"
