"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// Exemple de données utilisateurs
const initialUsers = [
  {
    id: 1,
    prenom: "Jean",
    nom: "Dupont",
    email: "jean.dupont@example.com",
    telephone: "+221 77 123 45 67",
    actif: true,
  },
  {
    id: 2,
    prenom: "Awa",
    nom: "Ndiaye",
    email: "awa.ndiaye@example.com",
    telephone: "+221 76 987 65 43",
    actif: false,
  },
  {
    id: 3,
    prenom: "Moussa",
    nom: "Ba",
    email: "moussa.ba@example.com",
    telephone: "+221 70 111 22 33",
    actif: true,
  },
];

// Exemple de produits
const produits = [
  {
    id: 1,
    titre: "Tomates bio du jardin",
    description: "Tomates fraîches et naturelles",
    prix: 2000,
    image: "/tomates.jpg",
    user: "Jean Dupont",
  },
  {
    id: 2,
    titre: "Poulets fermiers",
    description: "Poulets élevés en plein air",
    prix: 5000,
    image: "/poulet.jpg",
    user: "Awa Ndiaye",
  },
  {
    id: 3,
    titre: "Mangues sucrées",
    description: "Mangues locales bien mûres",
    prix: 1500,
    image: "/mangue.jpg",
    user: "Moussa Ba",
  },
];

export default function AdminPage() {
  const [users, setUsers] = useState(initialUsers);

  const toggleUserStatus = (id: number) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, actif: !u.actif } : u))
    );
  };

  return (
    <div className="max-w-6xl mx-auto py-10 space-y-12">
      {/* Section Utilisateurs */}
      <Card>
        <CardHeader>
          <CardTitle>Gestion des utilisateurs</CardTitle>
          <CardDescription>
            Liste des utilisateurs avec option de blocage/déblocage
          </CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b text-left">
                <th className="p-3">Nom</th>
                <th className="p-3">Email</th>
                <th className="p-3">Téléphone</th>
                <th className="p-3">Statut</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-b hover:bg-muted/40">
                  <td className="p-3">
                    {u.prenom} {u.nom}
                  </td>
                  <td className="p-3">{u.email}</td>
                  <td className="p-3">{u.telephone}</td>
                  <td className="p-3">
                    {u.actif ? (
                      <Badge variant="outline">Actif</Badge>
                    ) : (
                      <Badge variant="destructive">Bloqué</Badge>
                    )}
                  </td>
                  <td className="p-3">
                    <Button
                      size="sm"
                      variant={u.actif ? "destructive" : "outline"}
                      onClick={() => toggleUserStatus(u.id)}
                    >
                      {u.actif ? "Bloquer" : "Débloquer"}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* Section Produits */}
      <div>
        <h2 className="text-xl font-bold mb-4">Tous les produits</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {produits.map((p) => (
            <Card
              key={p.id}
              className="overflow-hidden hover:shadow-lg transition"
            >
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
              <CardContent className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">{p.prix} CFA</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Posté par {p.user}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
