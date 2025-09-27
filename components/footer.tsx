import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Leaf, Instagram, Phone, Mail, MapPin, Clock, Music2 } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Newsletter Section */}
      {/* <div className="bg-green-600 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-4">Restez informé des nouveautés</h3>
            <p className="text-green-100 mb-6">
              Recevez nos conseils agricoles, promotions et nouveaux produits directement dans votre boîte mail
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input placeholder="Votre adresse email" className="bg-white text-gray-900" />
              <Button variant="secondary" className="bg-white text-green-600 hover:bg-gray-100">
                S'abonner
              </Button>
            </div>
          </div>
        </div>
      </div> */}

      {/* Main Footer */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
            {/* Company Info */}
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                  <Leaf className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">AgriEcom</h3>
                  <p className="text-sm text-gray-400">Semences de qualité</p>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Votre partenaire de confiance pour des semences de qualité et un accompagnement agricole personnalisé en
                Afrique de l'Ouest.
              </p>
              <div className="flex gap-4">
                <a href="" target="_blank" rel="noopener noreferrer" className="flex-1">
    <Button variant="outline" size="sm" className="w-full bg-transparent">
      <Music2 className="h-4 w-4" />
    </Button>
  </a>
  <a href="" target="_blank" rel="noopener noreferrer" className="flex-1">
    <Button variant="outline" size="sm" className="w-full bg-transparent">
      <Instagram className="h-4 w-4" />
    </Button>
  </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Liens Rapides</h4>
              <nav className="space-y-3">
                <Link href="/catalogue" className="block text-gray-300 hover:text-white transition-colors">
                  Catalogue Produits
                </Link>
                <Link href="/services" className="block text-gray-300 hover:text-white transition-colors">
                  Nos Services
                </Link>
                <Link href="/about" className="block text-gray-300 hover:text-white transition-colors">
                  À Propos
                </Link>
                <Link href="/blog" className="block text-gray-300 hover:text-white transition-colors">
                  Blog Agricole
                </Link>
                <Link href="/contact" className="block text-gray-300 hover:text-white transition-colors">
                  Contact
                </Link>
              </nav>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Nos Services</h4>
              <nav className="space-y-3">
                <Link href="/services/conseil" className="block text-gray-300 hover:text-white transition-colors">
                  Conseil Agricole
                </Link>
                <Link href="/services/formation" className="block text-gray-300 hover:text-white transition-colors">
                  Formations en Ligne
                </Link>
                <Link href="/services/livraison" className="block text-gray-300 hover:text-white transition-colors">
                  Livraison sur Mesure
                </Link>
                <Link href="/services/financement" className="block text-gray-300 hover:text-white transition-colors">
                  Solutions de Financement
                </Link>
                <Link href="/services/analyse-sol" className="block text-gray-300 hover:text-white transition-colors">
                  Analyse de Sol
                </Link>
              </nav>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Contact</h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-green-400 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-300">
                    Guediaway 
                      <br />
                      Dakar, Sénégal
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <p className="text-gray-300">+221 123 456 78</p>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <p className="text-gray-300">AgriEcom@gmail.Com</p>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-green-400 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-300">
                      Lun - Ven: 8h00 - 18h00
                      <br />
                      Sam: 8h00 - 14h00
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-gray-800" />

      {/* Bottom Footer */}
      <div className="py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">{new Date().getFullYear()} AgriEcom. Tous droits réservés.</p>
            <div className="flex gap-6 text-sm">
              <Link href="/legal/privacy" className="text-gray-400 hover:text-white transition-colors">
                Politique de Confidentialité
              </Link>
              <Link href="/legal/terms" className="text-gray-400 hover:text-white transition-colors">
                Conditions d'Utilisation
              </Link>
              <Link href="/legal/cookies" className="text-gray-400 hover:text-white transition-colors">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
