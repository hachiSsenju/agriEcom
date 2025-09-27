"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Search, SlidersHorizontal, Filter } from "lucide-react"
import ProductCard from "@/components/product-card"

// Base de données étendue avec 60 produits
const allProducts = [
  // Céréales (15 produits)
  {
    id: 1,
    name: "Graines de Maïs Hybride Premium",
    price: 25000,
    originalPrice: 30000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Céréales",
    rating: 4.8,
    inStock: true,
    isNew: false,
    isBestSeller: true,
    climate: "Tropical",
    season: "Saison des pluies",
  },
  {
    id: 2,
    name: "Graines de Riz Parfumé NERICA",
    price: 35000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Céréales",
    rating: 4.9,
    inStock: true,
    isNew: false,
    isBestSeller: true,
    climate: "Tropical",
    season: "Saison des pluies",
  },
  {
    id: 3,
    name: "Graines de Mil Perlé",
    price: 22000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Céréales",
    rating: 4.6,
    inStock: true,
    isNew: true,
    isBestSeller: false,
    climate: "Sahélien",
    season: "Saison des pluies",
  },
  {
    id: 4,
    name: "Semences de Sorgho Résistant",
    price: 20000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Céréales",
    rating: 4.7,
    inStock: true,
    isNew: false,
    isBestSeller: false,
    climate: "Sahélien",
    season: "Saison des pluies",
  },
  {
    id: 5,
    name: "Graines de Fonio Blanc",
    price: 28000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Céréales",
    rating: 4.5,
    inStock: true,
    isNew: true,
    isBestSeller: false,
    climate: "Sahélien",
    season: "Saison des pluies",
  },
  {
    id: 6,
    name: "Maïs Jaune Local Amélioré",
    price: 18000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Céréales",
    rating: 4.4,
    inStock: true,
    isNew: false,
    isBestSeller: true,
    climate: "Tropical",
    season: "Saison des pluies",
  },
  {
    id: 7,
    name: "Riz Blanc Aromatique",
    price: 32000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Céréales",
    rating: 4.6,
    inStock: true,
    isNew: false,
    isBestSeller: false,
    climate: "Tropical",
    season: "Saison des pluies",
  },
  {
    id: 8,
    name: "Mil Rouge Traditionnel",
    price: 19000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Céréales",
    rating: 4.3,
    inStock: true,
    isNew: false,
    isBestSeller: false,
    climate: "Sahélien",
    season: "Saison des pluies",
  },
  {
    id: 9,
    name: "Sorgho Blanc Sucré",
    price: 21000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Céréales",
    rating: 4.5,
    inStock: false,
    isNew: true,
    isBestSeller: false,
    climate: "Sahélien",
    season: "Saison des pluies",
  },
  {
    id: 10,
    name: "Avoine Tropicale",
    price: 24000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Céréales",
    rating: 4.2,
    inStock: true,
    isNew: true,
    isBestSeller: false,
    climate: "Tropical",
    season: "Saison sèche",
  },
  {
    id: 11,
    name: "Orge Résistante",
    price: 26000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Céréales",
    rating: 4.4,
    inStock: true,
    isNew: false,
    isBestSeller: false,
    climate: "Sahélien",
    season: "Saison sèche",
  },
  {
    id: 12,
    name: "Blé Dur Africain",
    price: 29000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Céréales",
    rating: 4.3,
    inStock: true,
    isNew: false,
    isBestSeller: false,
    climate: "Sahélien",
    season: "Saison sèche",
  },
  {
    id: 13,
    name: "Quinoa Adaptée",
    price: 45000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Céréales",
    rating: 4.7,
    inStock: true,
    isNew: true,
    isBestSeller: true,
    climate: "Tropical",
    season: "Toute saison",
  },
  {
    id: 14,
    name: "Épeautre Tropical",
    price: 38000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Céréales",
    rating: 4.1,
    inStock: true,
    isNew: true,
    isBestSeller: false,
    climate: "Tropical",
    season: "Saison sèche",
  },
  {
    id: 15,
    name: "Sarrasin Africain",
    price: 33000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Céréales",
    rating: 4.2,
    inStock: true,
    isNew: false,
    isBestSeller: false,
    climate: "Tropical",
    season: "Saison des pluies",
  },

  // Légumes (20 produits)
  {
    id: 16,
    name: "Semences de Tomate Roma Résistante",
    price: 15000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Légumes",
    rating: 4.6,
    inStock: true,
    isNew: true,
    isBestSeller: false,
    climate: "Tropical",
    season: "Toute saison",
  },
  {
    id: 17,
    name: "Semences d'Oignon Rouge Violet",
    price: 12000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Légumes",
    rating: 4.5,
    inStock: false,
    isNew: true,
    isBestSeller: false,
    climate: "Sahélien",
    season: "Saison sèche",
  },
  {
    id: 18,
    name: "Graines de Chou Cabus",
    price: 10000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Légumes",
    rating: 4.3,
    inStock: true,
    isNew: false,
    isBestSeller: false,
    climate: "Tropical",
    season: "Saison sèche",
  },
  {
    id: 19,
    name: "Semences de Carotte Orange",
    price: 8000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Légumes",
    rating: 4.4,
    inStock: true,
    isNew: false,
    isBestSeller: true,
    climate: "Tropical",
    season: "Saison sèche",
  },
  {
    id: 20,
    name: "Graines de Laitue Verte",
    price: 6000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Légumes",
    rating: 4.2,
    inStock: true,
    isNew: false,
    isBestSeller: false,
    climate: "Tropical",
    season: "Toute saison",
  },
  {
    id: 21,
    name: "Semences de Poivron Rouge",
    price: 18000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Légumes",
    rating: 4.7,
    inStock: true,
    isNew: true,
    isBestSeller: true,
    climate: "Tropical",
    season: "Toute saison",
  },
  {
    id: 22,
    name: "Aubergine Violette Longue",
    price: 14000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Légumes",
    rating: 4.5,
    inStock: true,
    isNew: false,
    isBestSeller: false,
    climate: "Tropical",
    season: "Toute saison",
  },
  {
    id: 23,
    name: "Courgette Verte Tendre",
    price: 11000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Légumes",
    rating: 4.3,
    inStock: true,
    isNew: false,
    isBestSeller: false,
    climate: "Tropical",
    season: "Toute saison",
  },
  {
    id: 24,
    name: "Épinard Géant d'Hiver",
    price: 7000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Légumes",
    rating: 4.1,
    inStock: true,
    isNew: false,
    isBestSeller: false,
    climate: "Tropical",
    season: "Saison sèche",
  },
  {
    id: 25,
    name: "Radis Rouge Rond",
    price: 5000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Légumes",
    rating: 4.0,
    inStock: true,
    isNew: false,
    isBestSeller: false,
    climate: "Tropical",
    season: "Saison sèche",
  },
  {
    id: 26,
    name: "Betterave Rouge Detroit",
    price: 9000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Légumes",
    rating: 4.2,
    inStock: true,
    isNew: false,
    isBestSeller: false,
    climate: "Tropical",
    season: "Saison sèche",
  },
  {
    id: 27,
    name: "Navet Blanc Globe",
    price: 6500,
    image: "/placeholder.svg?height=300&width=300",
    category: "Légumes",
    rating: 3.9,
    inStock: true,
    isNew: false,
    isBestSeller: false,
    climate: "Tropical",
    season: "Saison sèche",
  },
  {
    id: 28,
    name: "Brocoli Vert Calabrais",
    price: 16000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Légumes",
    rating: 4.6,
    inStock: true,
    isNew: true,
    isBestSeller: false,
    climate: "Tropical",
    season: "Saison sèche",
  },
  {
    id: 29,
    name: "Chou-fleur Blanc Neige",
    price: 17000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Légumes",
    rating: 4.4,
    inStock: true,
    isNew: false,
    isBestSeller: false,
    climate: "Tropical",
    season: "Saison sèche",
  },
  {
    id: 30,
    name: "Céleri Branche Vert",
    price: 13000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Légumes",
    rating: 4.1,
    inStock: true,
    isNew: false,
    isBestSeller: false,
    climate: "Tropical",
    season: "Saison sèche",
  },
  {
    id: 31,
    name: "Fenouil Doux de Florence",
    price: 15500,
    image: "/placeholder.svg?height=300&width=300",
    category: "Légumes",
    rating: 4.3,
    inStock: true,
    isNew: true,
    isBestSeller: false,
    climate: "Tropical",
    season: "Saison sèche",
  },
  {
    id: 32,
    name: "Artichaut Vert de Provence",
    price: 22000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Légumes",
    rating: 4.5,
    inStock: false,
    isNew: true,
    isBestSeller: false,
    climate: "Tropical",
    season: "Saison sèche",
  },
  {
    id: 33,
    name: "Asperge Verte Précoce",
    price: 35000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Légumes",
    rating: 4.7,
    inStock: true,
    isNew: true,
    isBestSeller: true,
    climate: "Tropical",
    season: "Saison des pluies",
  },
  {
    id: 34,
    name: "Poireau Géant d'Hiver",
    price: 12500,
    image: "/placeholder.svg?height=300&width=300",
    category: "Légumes",
    rating: 4.2,
    inStock: true,
    isNew: false,
    isBestSeller: false,
    climate: "Tropical",
    season: "Saison sèche",
  },
  {
    id: 35,
    name: "Ail Blanc de Lomagne",
    price: 25000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Légumes",
    rating: 4.8,
    inStock: true,
    isNew: false,
    isBestSeller: true,
    climate: "Sahélien",
    season: "Saison sèche",
  },

  // Légumineuses (10 produits)
  {
    id: 36,
    name: "Haricots Niébé Améliorés",
    price: 18000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Légumineuses",
    rating: 4.7,
    inStock: true,
    isNew: false,
    isBestSeller: true,
    climate: "Sahélien",
    season: "Saison des pluies",
  },
  {
    id: 37,
    name: "Graines d'Arachide Valencia",
    price: 16000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Légumineuses",
    rating: 4.5,
    inStock: true,
    isNew: false,
    isBestSeller: false,
    climate: "Tropical",
    season: "Saison des pluies",
  },
  {
    id: 38,
    name: "Semences de Soja Jaune",
    price: 22000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Légumineuses",
    rating: 4.6,
    inStock: true,
    isNew: true,
    isBestSeller: false,
    climate: "Tropical",
    season: "Saison des pluies",
  },
  {
    id: 39,
    name: "Haricots Verts Grimpants",
    price: 14000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Légumineuses",
    rating: 4.4,
    inStock: true,
    isNew: false,
    isBestSeller: false,
    climate: "Tropical",
    season: "Toute saison",
  },
  {
    id: 40,
    name: "Pois Chiches Kabuli",
    price: 20000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Légumineuses",
    rating: 4.3,
    inStock: true,
    isNew: false,
    isBestSeller: false,
    climate: "Sahélien",
    season: "Saison sèche",
  },
  {
    id: 41,
    name: "Lentilles Corail",
    price: 24000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Légumineuses",
    rating: 4.5,
    inStock: true,
    isNew: true,
    isBestSeller: false,
    climate: "Sahélien",
    season: "Saison sèche",
  },
  {
    id: 42,
    name: "Fèves de Lima",
    price: 19000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Légumineuses",
    rating: 4.2,
    inStock: true,
    isNew: false,
    isBestSeller: false,
    climate: "Tropical",
    season: "Saison des pluies",
  },
  {
    id: 43,
    name: "Haricots Rouges Kidney",
    price: 17000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Légumineuses",
    rating: 4.4,
    inStock: true,
    isNew: false,
    isBestSeller: true,
    climate: "Tropical",
    season: "Saison des pluies",
  },
  {
    id: 44,
    name: "Pois Mange-tout",
    price: 15000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Légumineuses",
    rating: 4.1,
    inStock: true,
    isNew: false,
    isBestSeller: false,
    climate: "Tropical",
    season: "Saison sèche",
  },
  {
    id: 45,
    name: "Lupin Blanc Doux",
    price: 26000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Légumineuses",
    rating: 4.0,
    inStock: false,
    isNew: true,
    isBestSeller: false,
    climate: "Sahélien",
    season: "Saison des pluies",
  },

  // Fruits (8 produits)
  {
    id: 46,
    name: "Graines de Pastèque Sugar Baby",
    price: 8000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Fruits",
    rating: 4.4,
    inStock: true,
    isNew: false,
    isBestSeller: false,
    climate: "Tropical",
    season: "Saison sèche",
  },
  {
    id: 47,
    name: "Semences de Melon Cantaloup",
    price: 9000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Fruits",
    rating: 4.3,
    inStock: true,
    isNew: false,
    isBestSeller: false,
    climate: "Tropical",
    season: "Saison sèche",
  },
  {
    id: 48,
    name: "Graines de Papaye Solo",
    price: 12000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Fruits",
    rating: 4.6,
    inStock: true,
    isNew: true,
    isBestSeller: true,
    climate: "Tropical",
    season: "Toute saison",
  },
  {
    id: 49,
    name: "Semences de Concombre Long",
    price: 7000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Fruits",
    rating: 4.2,
    inStock: true,
    isNew: false,
    isBestSeller: false,
    climate: "Tropical",
    season: "Toute saison",
  },
  {
    id: 50,
    name: "Fraises Remontantes",
    price: 25000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Fruits",
    rating: 4.8,
    inStock: true,
    isNew: true,
    isBestSeller: true,
    climate: "Tropical",
    season: "Saison sèche",
  },
  {
    id: 51,
    name: "Physalis du Pérou",
    price: 18000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Fruits",
    rating: 4.5,
    inStock: true,
    isNew: true,
    isBestSeller: false,
    climate: "Tropical",
    season: "Toute saison",
  },
  {
    id: 52,
    name: "Raisin de Table",
    price: 45000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Fruits",
    rating: 4.7,
    inStock: false,
    isNew: true,
    isBestSeller: false,
    climate: "Tropical",
    season: "Saison des pluies",
  },
  {
    id: 53,
    name: "Kiwi Hardy",
    price: 55000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Fruits",
    rating: 4.6,
    inStock: true,
    isNew: true,
    isBestSeller: false,
    climate: "Tropical",
    season: "Saison des pluies",
  },

  // Épices (7 produits)
  {
    id: 54,
    name: "Graines de Piment Fort",
    price: 5000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Épices",
    rating: 4.8,
    inStock: true,
    isNew: false,
    isBestSeller: true,
    climate: "Tropical",
    season: "Toute saison",
  },
  {
    id: 55,
    name: "Semences de Gingembre",
    price: 25000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Épices",
    rating: 4.7,
    inStock: true,
    isNew: true,
    isBestSeller: false,
    climate: "Tropical",
    season: "Saison des pluies",
  },
  {
    id: 56,
    name: "Graines de Coriandre",
    price: 4000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Épices",
    rating: 4.3,
    inStock: true,
    isNew: false,
    isBestSeller: false,
    climate: "Tropical",
    season: "Saison sèche",
  },
  {
    id: 57,
    name: "Semences de Basilic Africain",
    price: 6000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Épices",
    rating: 4.5,
    inStock: true,
    isNew: false,
    isBestSeller: false,
    climate: "Tropical",
    season: "Toute saison",
  },
  {
    id: 58,
    name: "Curcuma Frais",
    price: 28000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Épices",
    rating: 4.6,
    inStock: true,
    isNew: true,
    isBestSeller: true,
    climate: "Tropical",
    season: "Saison des pluies",
  },
  {
    id: 59,
    name: "Cardamome Verte",
    price: 65000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Épices",
    rating: 4.9,
    inStock: true,
    isNew: true,
    isBestSeller: false,
    climate: "Tropical",
    season: "Saison des pluies",
  },
  {
    id: 60,
    name: "Cannelle de Ceylan",
    price: 42000,
    image: "/placeholder.svg?height=300&width=300",
    category: "Épices",
    rating: 4.4,
    inStock: true,
    isNew: false,
    isBestSeller: false,
    climate: "Tropical",
    season: "Toute saison",
  },
]

const categories = [
  "Toutes",
  "Céréales",
  "Légumes",
  "Légumineuses",
  "Fruits",
  "Épices",
  "Plantes Médicinales",
  "Engrais Bio",
  "Outils",
]
const climates = ["Tous", "Tropical", "Sahélien", "Équatorial"]
const seasons = ["Toutes", "Saison des pluies", "Saison sèche", "Toute saison"]

const PRODUCTS_PER_PAGE = 12

export default function CataloguePage() {
  const [filteredProducts, setFilteredProducts] = useState(allProducts)
  const [currentPage, setCurrentPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("Toutes")
  const [selectedClimate, setSelectedClimate] = useState("Tous")
  const [selectedSeason, setSelectedSeason] = useState("Toutes")
  const [priceRange, setPriceRange] = useState({ min: "", max: "" })
  const [showOnlyInStock, setShowOnlyInStock] = useState(false)
  const [showOnlyNew, setShowOnlyNew] = useState(false)
  const [showOnlyBestSellers, setShowOnlyBestSellers] = useState(false)
  const [sortBy, setSortBy] = useState("name")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [showFilters, setShowFilters] = useState(false)

  // Fonction de filtrage
  const filterProducts = () => {
    let filtered = allProducts

    // Recherche par nom
    if (searchTerm) {
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.category.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    // Filtre par catégorie
    if (selectedCategory !== "Toutes") {
      filtered = filtered.filter((product) => product.category === selectedCategory)
    }

    // Filtre par climat
    if (selectedClimate !== "Tous") {
      filtered = filtered.filter((product) => product.climate === selectedClimate)
    }

    // Filtre par saison
    if (selectedSeason !== "Toutes") {
      filtered = filtered.filter((product) => product.season === selectedSeason)
    }

    // Filtre par prix
    if (priceRange.min) {
      filtered = filtered.filter((product) => product.price >= Number.parseInt(priceRange.min))
    }
    if (priceRange.max) {
      filtered = filtered.filter((product) => product.price <= Number.parseInt(priceRange.max))
    }

    // Filtres booléens
    if (showOnlyInStock) {
      filtered = filtered.filter((product) => product.inStock)
    }
    if (showOnlyNew) {
      filtered = filtered.filter((product) => product.isNew)
    }
    if (showOnlyBestSellers) {
      filtered = filtered.filter((product) => product.isBestSeller)
    }

    // Tri
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "price-asc":
          return a.price - b.price
        case "price-desc":
          return b.price - a.price
        case "rating":
          return b.rating - a.rating
        case "name":
        default:
          return a.name.localeCompare(b.name)
      }
    })

    setFilteredProducts(filtered)
    setCurrentPage(1) // Reset to first page when filters change
  }

  // Appliquer les filtres à chaque changement
  useEffect(() => {
    filterProducts()
  }, [
    searchTerm,
    selectedCategory,
    selectedClimate,
    selectedSeason,
    priceRange,
    showOnlyInStock,
    showOnlyNew,
    showOnlyBestSellers,
    sortBy,
  ])

  // Calcul de la pagination
  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE)
  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE
  const endIndex = startIndex + PRODUCTS_PER_PAGE
  const currentProducts = filteredProducts.slice(startIndex, endIndex)

  const goToPage = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const resetFilters = () => {
    setSearchTerm("")
    setSelectedCategory("Toutes")
    setSelectedClimate("Tous")
    setSelectedSeason("Toutes")
    setPriceRange({ min: "", max: "" })
    setShowOnlyInStock(false)
    setShowOnlyNew(false)
    setShowOnlyBestSellers(false)
    setSortBy("name")
  }


  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Catalogue de Semences
          </h1>
          <p className="text-gray-600">
            Découvrez notre sélection complète de 50 semences adaptées au climat
            africain
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar / Drawer */}
          <div className="lg:col-span-1">
            {/* Toggle Button for Mobile */}
            <div className="lg:hidden mb-4">
              <Button
                onClick={() => setShowFilters(true)}
                variant="outline"
                className="w-full bg-white shadow-sm"
              >
                <Filter className="h-4 w-4 mr-2" />
                Afficher les filtres
              </Button>
            </div>

            {/* Drawer Overlay */}
            {showFilters && (
              <div
                className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                onClick={() => setShowFilters(false)}
              ></div>
            )}

            {/* Drawer Panel */}
            <div
              className={`fixed top-0 left-0 h-full w-80 bg-white shadow-lg transform transition-transform duration-300 z-50 lg:static lg:translate-x-0 ${
                showFilters ? "translate-x-0" : "-translate-x-full"
              }`}
            >
              <div className="flex justify-between items-center p-4 border-b">
                <h2 className="text-lg font-semibold flex items-center gap-2">
                  <SlidersHorizontal className="h-5 w-5" /> Filtres
                </h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowFilters(false)}
                >
                  ✕
                </Button>
              </div>

              <div className="p-4 space-y-6 overflow-y-auto h-full">
                {/* Search */}
                <div>
                  <Label htmlFor="search">Rechercher</Label>
                  <div className="relative mt-2">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input id="search" placeholder="Nom du produit..." className="pl-10" />
                  </div>
                </div>

                <Separator />

                {/* Example Filter */}
                <div>
                  <Label>Catégorie</Label>
                  <Select>
                    <SelectTrigger className="mt-2 w-full">
                      <SelectValue placeholder="Toutes les catégories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="légumes">Légumes</SelectItem>
                      <SelectItem value="fruits">Fruits</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                {/* Boolean Filters */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="inStock" />
                    <Label htmlFor="inStock">En stock uniquement</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="new" />
                    <Label htmlFor="new">Nouveaux produits</Label>
                  </div>
                </div>

                <Separator />

                <Button
                  onClick={() => setShowFilters(false)}
                  className="w-full bg-green-600 hover:bg-green-700 text-white"
                >
                  Appliquer les filtres
                </Button>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Exemple de produit */}
              {allProducts.map((product) => (
              <ProductCard key={product.id}  product={product}>
                
              </ProductCard>
            ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
