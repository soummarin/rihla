import { motion } from "framer-motion";
import { Star, Check, Moon } from "lucide-react";
import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";
import { Button } from "@/components/ui/button";
import umrahImg from "@/assets/umrah-hero.jpg";
import { openReservation } from "@/lib/reservation";

const packages = [
  {
    name: "Économique",
    price: "280 000 DA",
    duration: "10 jours",
    features: ["Vol A/R", "Hôtel 3★ (500m du Haram)", "Visa Umrah", "Transferts", "Guide religieux"],
    popular: false,
  },
  {
    name: "Standard",
    price: "380 000 DA",
    duration: "12 jours",
    features: ["Vol A/R", "Hôtel 4★ (200m du Haram)", "Visa Umrah", "Transferts VIP", "Guide religieux", "Demi-pension", "Visite de Médine"],
    popular: true,
  },
  {
    name: "VIP",
    price: "550 000 DA",
    duration: "14 jours",
    features: ["Vol Business", "Hôtel 5★ (vue Haram)", "Visa Umrah", "Chauffeur privé", "Guide personnel", "Pension complète", "Visite Médine & Taif", "Cadeau souvenir"],
    popular: false,
  },
  {
    name: "Spécial Ramadan",
    price: "450 000 DA",
    duration: "15 jours",
    features: ["Vol A/R", "Hôtel 4★ (proche Haram)", "Visa Umrah", "Transferts", "Guide religieux", "Iftar & Suhoor", "Programme spirituel", "Visite de Médine"],
    popular: false,
  },
];

const steps = [
  { num: "1", title: "Inscription", desc: "Remplissez le formulaire et choisissez votre package" },
  { num: "2", title: "Documents", desc: "Fournissez passeport, photos et certificat de vaccination" },
  { num: "3", title: "Visa", desc: "Nous nous occupons de l'obtention de votre visa Umrah" },
  { num: "4", title: "Départ", desc: "Voyagez en toute sérénité avec notre accompagnement" },
];

const Umrah = () => (
  <Layout>
    {/* Hero */}
    <section className="relative min-h-[60vh] flex items-center">
      <div className="absolute inset-0">
        <img src={umrahImg} alt="La Mecque" className="w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/90 to-navy/60" />
      </div>
      <div className="relative container-custom px-4 sm:px-6 lg:px-8 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <Moon className="h-16 w-16 text-gold mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-4">
            Umrah & <span className="text-gradient-gold">Hajj</span>
          </h1>
          <p className="text-primary-foreground/80 max-w-xl mx-auto text-lg">
            Accomplissez votre pèlerinage dans les meilleures conditions avec Rihla Voyages
          </p>
        </motion.div>
      </div>
    </section>

    {/* Packages */}
    <section className="section-padding bg-cream islamic-pattern">
      <div className="container-custom">
        <SectionTitle title="Nos Packages" subtitle="Des formules adaptées à tous les budgets" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative bg-card rounded-xl p-6 border card-hover ${p.popular ? "border-gold ring-2 ring-gold/30" : "border-border"}`}
            >
              {p.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold text-accent-foreground text-xs font-bold px-4 py-1 rounded-full">
                  Populaire
                </span>
              )}
              <h3 className="font-display font-bold text-xl mb-1 text-center">{p.name}</h3>
              <p className="text-center text-muted-foreground text-sm mb-4">{p.duration}</p>
              <p className="text-center text-3xl font-bold text-gold mb-6">{p.price}</p>
              <ul className="space-y-2 mb-6">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-green-deep flex-shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Button className={`w-full font-semibold ${p.popular ? "bg-gold text-accent-foreground hover:bg-gold-light" : "bg-primary text-primary-foreground hover:bg-navy-light"}`} onClick={() => openReservation(`Package Umrah ${p.name} – ${p.duration}`)}>
                Réserver
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Steps */}
    <section className="section-padding gradient-navy">
      <div className="container-custom">
        <SectionTitle title="Comment ça marche ?" subtitle="Les étapes pour réaliser votre Umrah" light />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="text-center"
            >
              <div className="w-16 h-16 rounded-full gradient-gold flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-accent-foreground">
                {s.num}
              </div>
              <h3 className="font-display font-bold text-lg text-primary-foreground mb-2">{s.title}</h3>
              <p className="text-primary-foreground/70 text-sm">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Umrah;
