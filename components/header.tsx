"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import {  Search, User, Menu, Phone, Mail, MapPin, LucidePhoneOutgoing, MessageCircle, Leaf, ShoppingCart, Badge, Plus } from "lucide-react"
export default function Header() {
  const [cartCount] = useState(3) // Placeholder pour le nombre d'articles dans le panier

  return (
    <header className="border-b bg-white sticky top-0 z-50">
      {/* Top Bar */}
     

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
              <Leaf/>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-gray-900">AgriEcom</h1>
              <p className="text-xs text-gray-500"></p>
            </div>
          </Link>
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input placeholder="Rechercher des semences..." className="pl-10 pr-4" />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* Mobile Search */}
            <Button variant="ghost" size="sm" className="md:hidden">
              <Search className="h-5 w-5" />
            </Button>

            {/* Cart */}
            <Button asChild variant="ghost" size="sm" className="relative">
              <Link href="/panier">
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-green-600">
                    {cartCount}
                  </Badge>
                )}
              </Link>
            </Button>

            {/* User Account */}
            <Button asChild variant="ghost" size="sm">
              <Link href="/auth/login">
                <User className="h-5 w-5" />
                <span className="hidden sm:inline ml-2">Connexion</span>
              </Link>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <Link href="/produit/new">
                <Plus className="h-5 w-5" />
                <span className="hidden sm:inline ml-2">poster</span>
              </Link>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <Link href="/auth/profil">
                <User className="h-5 w-5" />
                <span className="hidden sm:inline ml-2">Profil</span>
              </Link>
            </Button>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="md:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Menu</SheetTitle>
                  <SheetDescription>Navigation AgriEcom</SheetDescription>
                </SheetHeader>
                <nav className="flex flex-col gap-4 mt-6">
                  <Link href="/" className="text-lg font-medium">
                    Accueil
                  </Link>
                  <Link href="/catalogue" className="text-lg font-medium">
                    Catalogue
                  </Link>
                
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <div className="hidden md:block border-t">
        <div className="container mx-auto px-4">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <Link href="/" legacyBehavior passHref>
                  <NavigationMenuLink className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50">
                    Accueil
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger>Catalogue</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid gap-3 p-6 w-[400px]">
                    <div className="grid grid-cols-2 gap-4">
                      <Link
                        href="/catalogue?category=cereales"
                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                      >
                        <div className="text-sm font-medium leading-none">Céréales</div>
                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                          Maïs, riz, mil, sorgho
                        </p>
                      </Link>
                      <Link
                        href="/catalogue?category=legumes"
                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                      >
                        <div className="text-sm font-medium leading-none">Légumes</div>
                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                          Tomates, oignons, choux
                        </p>
                      </Link>
                      <Link
                        href="/catalogue?category=legumineuses"
                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                      >
                        <div className="text-sm font-medium leading-none">Légumineuses</div>
                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                          Haricots, pois, arachides
                        </p>
                      </Link>
                      <Link
                        href="/catalogue?category=fruits"
                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                      >
                        <div className="text-sm font-medium leading-none">Fruits</div>
                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                          Pastèques, melons, papayes
                        </p>
                      </Link>
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

            
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </div>
    </header>
  )
}
