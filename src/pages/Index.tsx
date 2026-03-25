import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Plane, Hotel, Map, FileText, Star, ChevronRight, Moon } from "lucide-react";
import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-travel.jpg";
import istanbulImg from "@/assets/istanbul.jpg";
import malaysiaImg from "@/assets/malaysia.jpg";
import parisImg from "@/assets/paris.jpg";
import marocImg from "@/assets/maroc.jpg";

const services = [
  { icon: Plane, title: "Vols", desc: "Réservez vos billets d'avion aux meilleurs prix", to: "/vols" },
  { icon: Hotel, title: "Hôtels", desc: "Hébergements de qualité dans le monde entier", to: "/hotels" },
  { icon: Map, title: "Voyages Organisés", desc: "Circuits touristiques tout compris", to: "/voyages" },
  { icon: FileText, title: "Visa", desc: "Assistance complète pour vos demandes de visa", to: "/visa" },
  { icon: Moon, title: "Umrah & Hajj", desc: "Pèlerinage avec accompagnement spirituel", to: "/umrah" },
];

const destinations = [
  { name: "Istanbul", country: "Turquie", price: "À partir de 45 000 DA", img: istanbulImg },
  { name: "Kuala Lumpur", country: "Malaisie", price: "À partir de 120 000 DA", img: malaysiaImg },
  { name: "Paris", country: "France", price: "À partir de 65 000 DA", img: parisImg },
  { name: "Marrakech", country: "Maroc", price: "À partir de 35 000 DA", img: marocImg },
];

const testimonials = [
  { name: "Ahmed B.", text: "Service exceptionnel ! Notre Umrah était parfaitement organisée. Je recommande vivement Rihla Voyages.", rating: 5 },
  { name: "Fatima K.", text: "Un voyage en Turquie inoubliable grâce à l'équipe de Rihla. Tout était bien planifié.", rating: 5 },
  { name: "Mohamed S.", text: "Rapide, professionnel et à l'écoute. Mon visa a été obtenu en un temps record.", rating: 5 },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const Index = () => (
  <Layout>
    {/* Hero */}
    <section className="relative min-h-[90vh] flex items-center">
      <div className="absolute inset-0">
        <img src={heroImg} alt="Destination de rêve" className="w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/70 to-navy/40" />
      </div>
      <div className="relative container-custom px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <h1 className="text-4xl md:text-6xl font-display font-bold text-primary-foreground mb-6 leading-tight">
            Voyagez avec <span className="text-gradient-gold">Rihla Voyages</span>
          </h1>
          <p className="text-lg text-primary-foreground/80 mb-8 leading-relaxed">
            Découvrez le monde avec notre agence. Vols, hôtels, circuits touristiques et pèlerinage Umrah & Hajj — nous organisons tout pour vous.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild className="bg-gold text-accent-foreground hover:bg-gold-light font-semibold px-8 py-6 text-base">
              <Link to="/voyages">Réservez maintenant</Link>
            </Button>
            <Button asChild variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-8 py-6 text-base">
              <Link to="/a-propos">En savoir plus</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>

    {/* Services */}
    <section className="section-padding bg-background">
      <div className="container-custom">
        <SectionTitle title="Nos Services" subtitle="Des solutions complètes pour tous vos besoins de voyage" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {services.map((s, i) => (
            <motion.div key={s.title} {...fadeUp} transition={{ delay: i * 0.1, duration: 0.5 }}>
              <Link to={s.to} className="block p-6 bg-card rounded-xl card-hover text-center group border border-border">
                <div className="w-14 h-14 rounded-full gradient-gold flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <s.icon className="h-7 w-7 text-accent-foreground" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">{s.title}</h3>
                <p className="text-muted-foreground text-sm">{s.desc}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Destinations */}
    <section className="section-padding bg-cream">
      <div className="container-custom">
        <SectionTitle title="Destinations Populaires" subtitle="Les destinations préférées de nos voyageurs" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((d, i) => (
            <motion.div key={d.name} {...fadeUp} transition={{ delay: i * 0.1, duration: 0.5 }}>
              <div className="rounded-xl overflow-hidden card-hover bg-card">
                <div className="relative h-56">
                  <img src={d.img} alt={d.name} loading="lazy" className="w-full h-full object-cover" width={800} height={600} />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy/80 to-transparent p-4">
                    <h3 className="font-display text-xl font-bold text-primary-foreground">{d.name}</h3>
                    <p className="text-primary-foreground/80 text-sm">{d.country}</p>
                  </div>
                </div>
                <div className="p-4 flex items-center justify-between">
                  <span className="text-gold font-semibold text-sm">{d.price}</span>
                  <Link to="/voyages" className="text-primary hover:text-gold transition-colors">
                    <ChevronRight className="h-5 w-5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="section-padding gradient-navy islamic-pattern">
      <div className="container-custom">
        <SectionTitle title="Témoignages" subtitle="Ce que disent nos clients" light />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div key={t.name} {...fadeUp} transition={{ delay: i * 0.15, duration: 0.5 }}>
              <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-6 border border-primary-foreground/10">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-primary-foreground/80 text-sm mb-4 italic">"{t.text}"</p>
                <p className="text-gold font-semibold text-sm">{t.name}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="section-padding bg-background">
      <div className="container-custom text-center">
        <motion.div {...fadeUp}>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Prêt à partir ?</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Contactez-nous dès maintenant pour planifier votre prochain voyage de rêve.
          </p>
          <Button asChild className="bg-gold text-accent-foreground hover:bg-gold-light font-semibold px-10 py-6 text-lg">
            <Link to="/contact">Contactez-nous</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  </Layout>
);

export default Index;
