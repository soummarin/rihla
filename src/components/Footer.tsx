import { Link } from "react-router-dom";
import { Plane, Phone, Mail, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="gradient-navy text-primary-foreground">
    <div className="container-custom section-padding">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Plane className="h-6 w-6 text-gold" />
            <span className="text-xl font-display font-bold">Rihla Voyages</span>
          </div>
          <p className="text-primary-foreground/70 text-sm leading-relaxed">
            Votre partenaire de confiance pour des voyages inoubliables. Vols, hôtels, circuits et pèlerinage.
          </p>
        </div>
        <div>
          <h4 className="font-display text-lg mb-4 text-gold">Liens rapides</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/70">
            {[
              ["Accueil", "/"],
              ["Vols & Réservations", "/vols"],
              ["Hôtels", "/hotels"],
              ["Voyages Organisés", "/voyages"],
              ["Umrah & Hajj", "/umrah"],
              ["Visa & Documents", "/visa"],
              ["À propos", "/a-propos"],
              ["Contact", "/contact"],
            ].map(([label, to]) => (
              <li key={to}><Link to={to} className="hover:text-gold transition-colors">{label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-display text-lg mb-4 text-gold">Contact</h4>
          <ul className="space-y-3 text-sm text-primary-foreground/70">
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-gold" /> +213 795 26 08 42</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-gold" /> inassoummar05@gmail.com</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-gold" /> Alger, Algérie</li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-lg mb-4 text-gold">Horaires</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/70">
            <li>Dim - Jeu: 9h - 18h</li>
            <li>Vendredi: Fermé</li>
            <li>Samedi: 9h - 13h</li>
          </ul>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t border-primary-foreground/10 text-center text-sm text-primary-foreground/50">
        © {new Date().getFullYear()} Rihla Voyages. Tous droits réservés.
      </div>
    </div>
  </footer>
);

export default Footer;
