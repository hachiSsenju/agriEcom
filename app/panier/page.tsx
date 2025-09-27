"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  Heart,
  ArrowLeft,
  Truck,
  Shield,
  CreditCard,
  Gift,
  CheckCircle,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import ProductCard from "@/components/product-card"

// Données de démonstration pour le panier
const initialCartItems = [
  {
    id: 1,
    name: "Graines de Maïs Hybride Premium",
    price: 25000,
    originalPrice: 30000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Céréales",
    quantity: 2,
    inStock: true,
    maxQuantity: 10,
  },
  {
    id: 2,
    name: "Semences de Tomate Roma Résistante",
    price: 15000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Légumes",
    quantity: 1,
    inStock: true,
    maxQuantity: 5,
  },
  {
    id: 3,
    name: "Haricots Niébé Améliorés",
    price: 18000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Légumineuses",
    quantity: 3,
    inStock: true,
    maxQuantity: 8,
  },
]

// Produits suggérés
const suggestedProducts = [
  {
    id: 4,
    name: "Engrais Organique NPK",
    price: 12000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Engrais Bio",
    rating: 4.7,
    inStock: true,
    isNew: false,
    isBestSeller: true,
  },
  {
    id: 5,
    name: "Kit de Semis Complet",
    price: 25000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Outils",
    rating: 4.8,
    inStock: true,
    isNew: true,
    isBestSeller: true,
  },
]

export default function CartPage() {
  const [cartItems, setCartItems] = useState(initialCartItems)
  const [promoCode, setPromoCode] = useState("")
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discount: number } | null>(null)
  const [isCheckingOut, setIsCheckingOut] = useState(false)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "XOF",
      minimumFractionDigits: 0,
    }).format(price)
  }

  const updateQuantity = (id: number, newQuantity: number) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(0, Math.min(newQuantity, item.maxQuantity)) } : item,
      ),
    )
  }

  const removeItem = (id: number) => {
    setCartItems((items) => items.filter((item) => item.id !== id))
  }

  const applyPromoCode = () => {
    // Simulation de codes promo
    const validCodes = {
      WELCOME10: 10,
      FARMER20: 20,
      NEWBIE15: 15,
    }

    if (validCodes[promoCode as keyof typeof validCodes]) {
      setAppliedPromo({
        code: promoCode,
        discount: validCodes[promoCode as keyof typeof validCodes],
      })
      setPromoCode("")
    }
  }

  const removePromoCode = () => {
    setAppliedPromo(null)
  }

  // Calculs
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const promoDiscount = appliedPromo ? (subtotal * appliedPromo.discount) / 100 : 0
  const subtotalAfterPromo = subtotal - promoDiscount
  const shippingCost = subtotalAfterPromo >= 50000 ? 0 : 5000
  const total = subtotalAfterPromo + shippingCost

  const handleCheckout = async () => {
    setIsCheckingOut(true)
    // Simulation du processus de commande
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsCheckingOut(false)
    // Redirection vers la page de paiement
    window.location.href = "/checkout"
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingCart className="h-12 w-12 text-gray-400" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Votre panier est vide</h1>
            <p className="text-gray-600 mb-8">
              Découvrez notre sélection de semences de qualité et commencez votre projet agricole dès aujourd'hui.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-green-600 hover:bg-green-700">
                <Link href="/catalogue">
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  Voir le catalogue
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/">
                  <ArrowLeft className="mr-2 h-5 w-5" />
                  Retour à l'accueil
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button asChild variant="ghost" size="sm">
            <Link href="/catalogue">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Continuer mes achats
            </Link>
          </Button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900">Mon Panier</h1>
            <p className="text-gray-600">
              {cartItems.length} article{cartItems.length > 1 ? "s" : ""} dans votre panier
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {/* Shipping Info */}
            <Alert>
              <Truck className="h-4 w-4" />
              <AlertDescription>
                <strong>Livraison gratuite</strong> dès 50 000 FCFA d'achat. Plus que{" "}
                <strong>{formatPrice(Math.max(0, 50000 - subtotal))}</strong> pour en bénéficier !
              </AlertDescription>
            </Alert>

            {/* Cart Items List */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingCart className="h-5 w-5" />
                  Articles sélectionnés
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {cartItems.map((item, index) => (
                  <div key={item.id}>
                    <div className="flex gap-4">
                      <div className="relative w-20 h-20 flex-shrink-0">
                        <Image
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          fill
                          className="object-cover rounded-lg"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-semibold text-gray-900 line-clamp-2">{item.name}</h3>
                            <Badge variant="secondary" className="text-xs mt-1">
                              {item.category}
                            </Badge>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-green-600">{formatPrice(item.price)}</span>
                              {item.originalPrice && (
                                <span className="text-sm text-gray-500 line-through">
                                  {formatPrice(item.originalPrice)}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center border rounded-lg">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                disabled={item.quantity <= 1}
                              >
                                <Minus className="h-4 w-4" />
                              </Button>
                              <span className="px-3 py-1 font-medium">{item.quantity}</span>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                disabled={item.quantity >= item.maxQuantity}
                              >
                                <Plus className="h-4 w-4" />
                              </Button>
                            </div>
                            <span className="text-sm text-gray-500">Max: {item.maxQuantity}</span>
                          </div>

                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm">
                              <Heart className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => removeItem(item.id)}>
                              <Trash2 className="h-4 w-4 text-red-500" />
                            </Button>
                          </div>
                        </div>

                        <div className="mt-2 text-right">
                          <span className="text-lg font-bold text-gray-900">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                    {index < cartItems.length - 1 && <Separator className="mt-6" />}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            {/* Promo Code */}
           

            {/* Order Summary */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle>Récapitulatif</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Sous-total</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>

                {appliedPromo && (
                  <div className="flex justify-between text-green-600">
                    <span>Remise ({appliedPromo.code})</span>
                    <span>-{formatPrice(promoDiscount)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Livraison</span>
                  <span className={shippingCost === 0 ? "text-green-600 font-medium" : ""}>
                    {shippingCost === 0 ? "Gratuite" : formatPrice(shippingCost)}
                  </span>
                </div>

                <Separator />

                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-green-600">{formatPrice(total)}</span>
                </div>

                <Button
                  onClick={handleCheckout}
                  size="lg"
                  className="w-full bg-green-600 hover:bg-green-700"
                  disabled={isCheckingOut}
                >
                  {isCheckingOut ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                      Traitement...
                    </>
                  ) : (
                    <>
                      <CreditCard className="mr-2 h-4 w-4" />
                      Passer la commande
                    </>
                  )}
                </Button>

                {/* Security Info */}
                <div className="space-y-2 pt-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Shield className="h-4 w-4 text-green-600" />
                    <span>Paiement 100% sécurisé</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Truck className="h-4 w-4 text-green-600" />
                    <span>Livraison sous 24-48h</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Suggested Products */}
       
      </div>
    </div>
  )
}
