import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Leaf, Truck, Users, BookOpen, ArrowRight, ShoppingCart } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import ProductCard from "@/components/product-card"
import ServiceCard from "@/components/service-card"
import redlady1 from '@/assets/images/redlady1.jpg'
import redlady2 from '@/assets/images/redlady2.webp'
import redlady3 from '@/assets/images/redlady3.jpg'
import redroyale1 from '@/assets/images/redroyale1.webp'
import piment1 from '@/assets/images/piment1.jpeg'
import crimson1 from '@/assets/images/crimson1.jpg'
// Données de démonstration
const featuredProducts = [
  {
    id: 1,
    name: "Graines de Papaye red lady",
    price: 18000,
    originalPrice: 20000,
    image: redlady2,
    category: "Céréales",
    rating: 4.8,
    inStock: true,
    isNew: false,
    isBestSeller: true,
  },
  {
    id: 2,
    name: "Graines de Papaye red lady",
    price: 18000,
    originalPrice: 20000,
    image: redroyale1,
    category: "Fruit",
    rating: 4.8,
    inStock: true,
    isNew: false,
    isBestSeller: true,
  },
  {
    id: 3,
    name: "Piment thailandais",
    price: 18000,
    originalPrice: 20000,
    image: piment1,
    category: "Legume",
    rating: 4.8,
    inStock: true,
    isNew: false,
    isBestSeller: true,
  },
  {
    id: 4,
    name: "Pastèque Crimson sweet",
    price: 18000,
    originalPrice: 20000,
    image: crimson1,
    category: "Fruit",
    rating: 4.8,
    inStock: true,
    isNew: true,
    isBestSeller: true,
  },
  // {
  //   id: 2,
  //   name: "Semences de Tomate Roma",
  //   price: 15000,
  //   image: "/placeholder.svg?height=300&width=300",
  //   category: "Légumes",
  //   rating: 4.6,
  //   inStock: true,
  //   isNew: true,
  //   isBestSeller: false,
  // },
  // {
  //   id: 3,
  //   name: "Graines de Riz Parfumé",
  //   price: 35000,
  //   image: "/placeholder.svg?height=300&width=300",
  //   category: "Céréales",
  //   rating: 4.9,
  //   inStock: true,
  //   isNew: false,
  //   isBestSeller: true,
  // },
  // {
  //   id: 4,
  //   name: "Semences d'Oignon Rouge",
  //   price: 12000,
  //   image: "/placeholder.svg?height=300&width=300",
  //   category: "Légumes",
  //   rating: 4.5,
  //   inStock: false,
  //   isNew: true,
  //   isBestSeller: false,
  // },
]

const services = [
  {
    icon: Users,
    title: "Conseil Agricole",
    description: "Accompagnement personnalisé par nos experts agronomes",
  },
  {
    icon: BookOpen,
    title: "Guides de Culture",
    description: "Calendriers de semis et techniques de plantation",
  },
  {
    icon: Truck,
    title: "Livraison Rapide",
    description: "Livraison sécurisée dans toute l'Afrique de l'Ouest",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 to-amber-50 py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-green-100 text-green-800 hover:bg-green-200">🌱 Nouvelle saison de plantation</Badge>
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Des semences de qualité pour une
                <span className="text-green-600"> agriculture prospère</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Découvrez notre sélection de graines certifiées, adaptées au climat africain. Cultivez l'avenir avec
                AgriEcom.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-green-600 hover:bg-green-700">
                  <Link href="/catalogue">
                    <ShoppingCart className="mr-2 h-5 w-5" />
                    Voir le Catalogue
                  </Link>
                </Button>
               
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://i.imgur.com/ZPgsvKL.png"
                alt="Agriculteur africain avec des semences"
                width={600}
                height={500}
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Promotion Banner */}
      <section className="bg-amber-100 py-4">
        {/* <div className="container mx-auto px-4">
          <div className="text-center">
            <p className="text-amber-800 font-medium">
              🎉 <strong>Offre spéciale :</strong> -20% sur toutes les semences de légumes jusqu'au 31 mars !
            </p>
          </div>
        </div> */}
      </section>

    

      {/* Best Sellers */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Meilleures Ventes</h2>
              <p className="text-gray-600">Les semences les plus appréciées par nos agriculteurs</p>
            </div>
            <Button asChild variant="outline">
              <Link href="/catalogue?filter=bestsellers">
                Voir tout
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts
              .filter((p) => p.isBestSeller)
              .map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
          </div>
        </div>
      </section>

      {/* New Products */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Nouveaux Produits</h2>
              <p className="text-gray-600">Découvrez nos dernières variétés de semences</p>
            </div>
            <Button asChild variant="outline">
              <Link href="/catalogue?filter=new">
                Voir tout
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts
              .filter((p) => p.isNew)
              .map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-green-600">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <Leaf className="h-16 w-16 text-white mx-auto mb-6" />
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">Prêt à faire pousser votre succès ?</h2>
            <p className="text-xl text-green-100 mb-8">
              Rejoignez des milliers d'agriculteurs qui nous font confiance pour leurs semences
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary">
                <Link href="/auth/register">Créer un compte</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-green-600 bg-transparent"
              >
                <Link href="/contact">Nous contacter</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
