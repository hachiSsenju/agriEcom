"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import {
  Star,
  ShoppingCart,
  Heart,
  Share2,
  Truck,
  Shield,
  Clock,
  Thermometer,
  Droplets,
  Calendar,
  MapPin,
  Plus,
  Minus,
} from "lucide-react"
import redlady1 from '@/assets/images/redlady1.jpg'
import redlady2 from '@/assets/images/redlady2.webp'
import redlady3 from '@/assets/images/redlady3.jpg'
import Image from "next/image"
import Link from "next/link"
import ProductCard from "@/components/product-card"

// Données de démonstration pour le produit
const productData = {
  id: 1,
  name: "Graines de Papaye hermaphrodite red lady",
  price: 18000,
  originalPrice: 20000,
  images: [
    redlady1,
    redlady2,
    redlady3,
  ],
  category: "Fruit",
  rating: 4.8,
  reviewCount: 124,
  inStock: true,
  stockQuantity: 25,
  isNew: false,
  isBestSeller: true,
  description:
    "Variété Hermaphrodite de papaye red lady, idéale pour les climats tropicaux. Graines de haute qualité, garantissant un rendement optimal et une résistance aux maladies.",
  features: [
    "Rendement élevé : 6-8 tonnes par hectare",
    "Résistance aux maladies communes",
    "Adaptation au climat tropical",
    "Cycle de croissance 180-200 jours",
    "Grains de qualité supérieure",
  ],
  specifications: {
    Type: "Hybride hermaphrodite",
    Climat: "Tropical, Sahélien",
    Saison: "Saison des pluies",
    Cycle: "180-200 jours",
    Rendement: "6-8 tonnes/hectare",
    Espacement: "125cm x 25cm",
    Profondeur: "20-30 cm",
    Germination: "85-90%",
  },
  culturalGuide: {
    soil: "Sol bien drainé, riche en matière organique, pH 6.0-7.5",
    climate: "Température optimale 20-30°C, pluviométrie 500-800mm",
    planting: "Semis direct en lignes, 2-3 graines par poquet",
    care: "Sarclage régulier, buttage à 45 jours, fertilisation NPK",
  },
}

// Produits similaires
const similarProducts = [
  {
    id: 2,
    name: "Graines de Maïs Local Amélioré",
    price: 18000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Céréales",
    rating: 4.5,
    inStock: true,
    isNew: false,
    isBestSeller: false,
  },
  {
    id: 3,
    name: "Semences de Sorgho Résistant",
    price: 22000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Céréales",
    rating: 4.6,
    inStock: true,
    isNew: true,
    isBestSeller: false,
  },
  {
    id: 4,
    name: "Graines de Mil Perlé",
    price: 20000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Céréales",
    rating: 4.4,
    inStock: true,
    isNew: false,
    isBestSeller: true,
  },
]

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [isFavorite, setIsFavorite] = useState(false)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "XOF",
      minimumFractionDigits: 0,
    }).format(price)
  }

  const discount = productData.originalPrice ? Math.round((1 - productData.price / productData.originalPrice) * 100) : 0

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-600 mb-8">
          <Link href="/" className="hover:text-green-600">
            Accueil
          </Link>
          <span>/</span>
          <Link href="/catalogue" className="hover:text-green-600">
            Catalogue
          </Link>
          <span>/</span>
          <Link href={`/catalogue?category=${productData.category}`} className="hover:text-green-600">
            {productData.category}
          </Link>
          <span>/</span>
          <span className="text-gray-900">{productData.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Images */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-lg overflow-hidden bg-white">
              <Image
                src={productData.images[selectedImage] || "/placeholder.svg"}
                alt={productData.name}
                fill
                className="object-cover"
              />
              {productData.isBestSeller && (
                <Badge className="absolute top-4 left-4 bg-amber-500 hover:bg-amber-600">Best-seller</Badge>
              )}
              {discount > 0 && (
                <Badge className="absolute top-4 right-4 bg-red-500 hover:bg-red-600">-{discount}%</Badge>
              )}
            </div>

            <div className="grid grid-cols-4 gap-2">
              {productData.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImage === index ? "border-green-500" : "border-gray-200"
                  }`}
                >
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`${productData.name} ${index + 1}`}
                    width={100}
                    height={100}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="secondary">{productData.category}</Badge>
                {productData.inStock ? (
                  <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
                    En stock ({productData.stockQuantity} unités)
                  </Badge>
                ) : (
                  <Badge variant="destructive">Rupture de stock</Badge>
                )}
              </div>

              <h1 className="text-3xl font-bold text-gray-900 mb-4">{productData.name}</h1>

              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.floor(productData.rating) ? "fill-amber-400 text-amber-400" : "text-gray-300"
                      }`}
                    />
                  ))}
                  <span className="text-sm text-gray-600 ml-2">
                    {productData.rating} ({productData.reviewCount} avis)
                  </span>
                </div>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4">
              <span className="text-3xl font-bold text-green-600">{formatPrice(productData.price)}</span>
              {productData.originalPrice && (
                <span className="text-xl text-gray-500 line-through">{formatPrice(productData.originalPrice)}</span>
              )}
            </div>

            {/* Description */}
            <p className="text-gray-700 leading-relaxed">{productData.description}</p>

            {/* Features */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Caractéristiques principales :</h3>
              <ul className="space-y-2">
                {productData.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quantity and Actions */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                {/* <label className="font-medium text-gray-900">Quantité :</label> */}
                {/* <div className="flex items-center border rounded-lg">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="px-4 py-2 font-medium">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setQuantity(quantity + 1)}
                    disabled={quantity >= productData.stockQuantity}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div> */}
              </div>

              <div className="flex gap-4">
                <Button size="lg" className="flex-1 bg-green-600 hover:bg-green-700" disabled={!productData.inStock}>
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  Commander
                </Button>
                <Button variant="outline" size="lg" onClick={() => setIsFavorite(!isFavorite)}>
                  <Heart className={`h-5 w-5 ${isFavorite ? "fill-red-500 text-red-500" : ""}`} />
                </Button>
                <Button variant="outline" size="lg">
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Shipping Info */}
            <div className="bg-green-50 rounded-lg p-4 space-y-3">
              <div className="flex items-center gap-3">
                <Truck className="h-5 w-5 text-green-600" />
                <span className="text-sm text-gray-700">Livraison gratuite dès 50 000 FCFA</span>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 text-green-600" />
                <span className="text-sm text-gray-700">Garantie qualité - Remboursement si non satisfait</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-green-600" />
                <span className="text-sm text-gray-700">Expédition sous 24-48h</span>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Information Tabs */}
        <Card className="mb-16">
          <Tabs defaultValue="specifications" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="specifications">Spécifications</TabsTrigger>
              <TabsTrigger value="culture">Guide de Culture</TabsTrigger>
              <TabsTrigger value="reviews">Avis ({productData.reviewCount})</TabsTrigger>
            </TabsList>

            <TabsContent value="specifications" className="p-6">
              <div className="grid md:grid-cols-2 gap-6">
                {Object.entries(productData.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="font-medium text-gray-900">{key}</span>
                    <span className="text-gray-700">{value}</span>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="culture" className="p-6">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-5 w-5 text-amber-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Sol requis</h4>
                      <p className="text-gray-700">{productData.culturalGuide.soil}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Thermometer className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Climat</h4>
                      <p className="text-gray-700">{productData.culturalGuide.climate}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Calendar className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Plantation</h4>
                      <p className="text-gray-700">{productData.culturalGuide.planting}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Droplets className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Entretien</h4>
                      <p className="text-gray-700">{productData.culturalGuide.care}</p>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="reviews" className="p-6">
              <div className="text-center py-8">
                <p className="text-gray-600">Les avis clients seront bientôt disponibles.</p>
              </div>
            </TabsContent>
          </Tabs>
        </Card>

        {/* Similar Products */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Produits similaires</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {similarProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
