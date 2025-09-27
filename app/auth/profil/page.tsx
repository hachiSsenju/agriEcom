"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

// Exemple de données utilisateur
const user = {
  prenom: "Jean",
  nom: "Dupont",
  email: "jean.dupont@example.com",
  telephone: "+221 77 123 45 67",
  avatar: "/avatar.png",
}

// Exemple de produits
const produits = [
  {
    id: 1,
    titre: "Tomates bio du jardin",
    description: "Tomates fraîches et naturelles",
    prix: 2000,
    image: "/tomates.jpg",
  },
  {
    id: 2,
    titre: "Poulets fermiers",
    description: "Poulets élevés en plein air",
    prix: 5000,
    image: "/poulet.jpg",
  },
  {
    id: 3,
    titre: "Mangues sucrées",
    description: "Mangues locales bien mûres",
    prix: 1500,
    image: "/mangue.jpg",
  },
]

export default function UserProfilePage() {
  return (
    <div className="max-w-5xl mx-auto py-10 space-y-10">
      {/* Infos utilisateur */}
      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={user.avatar} alt={user.nom} />
              <AvatarFallback>{user.prenom[0]}{user.nom[0]}</AvatarFallback>
            </Avatar>
            <div>
              <CardTitle>{user.prenom} {user.nom}</CardTitle>
              <CardDescription>Profil utilisateur</CardDescription>
            </div>
          </div>
          <Button variant="outline">Modifier le profil</Button>
        </CardHeader>
        <CardContent className="grid gap-3">
          <div>
            <strong>Email : </strong> {user.email}
          </div>
          <div>
            <strong>Téléphone : </strong> {user.telephone}
          </div>
        </CardContent>
      </Card>

      {/* Produits postés */}
      <div>
        <h2 className="text-xl font-bold mb-4">Produits postés</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {produits.map((p) => (
            <Card key={p.id} className="overflow-hidden hover:shadow-lg transition">
              <div className="h-40 w-full overflow-hidden">
                <img
                  src={p.image}
                  alt={p.titre}
                  className="h-full w-full object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-lg">{p.titre}</CardTitle>
                <CardDescription>{p.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex items-center justify-between">
                <span className="font-semibold">{p.prix} CFA</span>
                <Button size="sm" variant="outline">Modifier</Button>
                <Button size="sm" variant="outline">Supprimer</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
