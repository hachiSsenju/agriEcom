"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ProductForm } from "@/components/product/product-form"
// import { ProductForm } from "@/components/product-form"

interface PostingPageProps {
  editingProduct?: any
  handleSubmitProduct: (data: any) => void
  isLoading?: boolean
}

export default function PostingPage({
  editingProduct,
  handleSubmitProduct,
  isLoading,
}: PostingPageProps) {
  const router = useRouter()
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (data: any) => {
    setSubmitting(true)
    await handleSubmitProduct(data)
    setSubmitting(false)
    router.push("/products") // redirect after save
  }

  return (
    <div className="max-w-4xl mx-auto py-10">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>
            {editingProduct ? "Modifier le produit" : "Ajouter un produit"}
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            {editingProduct
              ? "Modifiez les informations de votre produit"
              : "Ajoutez un nouveau produit à votre catalogue"}
          </p>
        </CardHeader>
        <CardContent>
          <ProductForm
            product={editingProduct || undefined}
            onSubmit={handleSubmit}
            onCancel={() => router.push("/products")}
            isLoading={isLoading || submitting}
          />
        </CardContent>
      </Card>
    </div>
  )
}
