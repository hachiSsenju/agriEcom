import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, ShoppingCart, Eye } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface Product {
  id: number
  name: string
  price: number
  originalPrice?: number
  image: string | any
  category: string
  rating: number
  inStock: boolean
  isNew: boolean
  isBestSeller: boolean
}

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "XOF",
      minimumFractionDigits: 0,
    }).format(price)
  }

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 border-0 shadow-md">
      <CardContent className="p-0">
        <div className="relative overflow-hidden rounded-t-lg">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            width={300}
            height={300}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.isNew && <Badge className="bg-blue-500 hover:bg-blue-600">Nouveau</Badge>}
            {product.isBestSeller && <Badge className="bg-amber-500 hover:bg-amber-600">Best-seller</Badge>}
            {!product.inStock && <Badge variant="destructive">Rupture</Badge>}
          </div>
          {product.originalPrice && (
            <div className="absolute top-3 right-3">
              <Badge className="bg-red-500 hover:bg-red-600">
                -{Math.round((1 - product.price / product.originalPrice) * 100)}%
              </Badge>
            </div>
          )}
        </div>

        <div className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <Badge variant="secondary" className="text-xs">
              {product.category}
            </Badge>
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span className="text-sm text-gray-600">{product.rating}</span>
            </div>
          </div>

          <h3 className="font-semibold text-gray-900 line-clamp-2">{product.name}</h3>

          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-green-600">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through">{formatPrice(product.originalPrice)}</span>
            )}
          </div>

          <div className="flex gap-2 pt-2">
            <Button asChild variant="outline" size="sm" className="flex-1 bg-transparent">
              <Link href={`/produit/${product.id}`}>
                <Eye className="h-4 w-4 mr-1" />
                Voir
              </Link>
            </Button>
            <Button size="sm" className="flex-1 bg-green-600 hover:bg-green-700" disabled={!product.inStock}>
              <ShoppingCart className="h-4 w-4 mr-1" />
              {product.inStock ? "Commender" : "Indisponible"}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
