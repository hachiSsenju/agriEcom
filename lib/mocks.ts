import type { User, Product, CartItem, Order } from "@/app/types/types"

// Mock Users
export const mockUsers: User[] = [
  {
    id: "1",
    email: "jean.martin@email.com",
    name: "Jean Martin",
    role: "producer",
    phone: "06 12 34 56 78",
    isBlocked: false,
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "2",
    email: "marie.dubois@email.com",
    name: "Marie Dubois",
    role: "buyer",
    phone: "06 98 76 54 32",
    isBlocked: false,
    createdAt: new Date("2024-02-01"),
  },
  {
    id: "3",
    email: "pierre.legrand@email.com",
    name: "Pierre Legrand",
    role: "producer",
    phone: "06 11 22 33 44",
    isBlocked: false,
    createdAt: new Date("2024-01-20"),
  },
  {
    id: "4",
    email: "admin@agriecom.fr",
    name: "Admin AgriEcom",
    role: "admin",
    isBlocked: false,
    createdAt: new Date("2024-01-01"),
  },
]

// Mock Products
export const mockProducts: Product[] = [
  {
    id: "1",
    title: "Tomates Bio du Jardin",
    description:
      "Tomates fraîches cultivées sans pesticides dans notre jardin familial. Variété ancienne au goût authentique.",
    price: 4.5,
    image: "/fresh-tomatoes.png",
    createdAt: new Date("2024-03-16"),
    updatedAt: new Date("2024-03-16"),
  },
  {
    id: "2",
    title: "Œufs de Poules Élevées au Sol",
    description: "Œufs frais de nos poules élevées en liberté, nourries aux grains bio. Collectés quotidiennement.",
    price: 3.2,
    image: "/fresh-farm-eggs.png",
    createdAt: new Date("2024-03-10"),
    updatedAt: new Date("2024-03-10"),
  },
  {
    id: "3",
    title: "Pommes de Terre Nouvelles",
    description: "Pommes de terre primeur récoltées à la main. Parfaites pour vos plats de printemps.",
    price: 2.8,
    image: "/new-potatoes.jpg",
    createdAt: new Date("2024-03-13"),
    updatedAt: new Date("2024-03-13"),
  },
]


// Mock Cart Items
export const mockCartItems: CartItem[] = [
  {
    id: "1",
    productId: "1",
    product: mockProducts[0],
    quantity: 2,
    userId: "2",
  },
  {
    id: "2",
    productId: "2",
    product: mockProducts[1],
    quantity: 1,
    userId: "2",
  },
]

// Mock Orders
export const mockOrders: Order[] = [
  {
    id: "1",
    userId: "2",
    user: mockUsers[1],
    items: mockCartItems,
    total: 12.2,
    status: "confirmed",
    createdAt: new Date("2024-03-15"),
    deliveryAddress: "123 Rue de la Paix, 75001 Paris",
  },
]
