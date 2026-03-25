import { motion } from "framer-motion";
import { Clock, MapPin, Users, Calendar } from "lucide-react";
import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";
import { Button } from "@/components/ui/button";
import istanbulImg from "@/assets/istanbul.jpg";
import malaysiaImg from "@/assets/malaysia.jpg";
import parisImg from "@/assets/paris.jpg";
import marocImg from "@/assets/maroc.jpg";
import { openReservation } from "@/lib/reservation";

const tours = [
  {
    title: "Merveilles de Turquie",
    destination: "Istanbul, Cappadoce, Antalya",
    duration: "10 jours",
    price: "180 000 DA",
    group: "15 personnes max",
    img: istanbulImg,
    highlights: ["Vol A/R inclus", "Hôtels 4★", "Guide francophone", "Demi-pension"],
  },
  {
    title: "Découverte de la Malaisie",
    destination: "Kuala Lumpur, Langkawi, Penang",
    duration: "12 jours",
    price: "250 000 DA",
    group: "12 personnes max",
    img: malaysiaImg,
    highlights: ["Vol A/R inclus", "Hôtels 5★", "Excursions incluses", "Pension complète"],
  },
  {
    title: "Escapade Parisienne",
    destination: "Paris, Versailles, Disneyland",
    duration: "7 jours",
    price: "195 000 DA",
    group: "20 personnes max",
    img: parisImg,
    highlights: ["Vol A/R inclus", "Hôtels 3★", "Visites guidées", "Petit-déjeuner"],
  },
  {
    title: "Circuit Marocain",
    destination: "Marrakech, Fès, Chefchaouen",
    duration: "8 jours",
    price: "120 000 DA",
    group: "18 personnes max",
    img: marocImg,
    highlights: ["Vol A/R inclus", "Riads traditionnels", "Guide local", "Demi-pension"],
  },
];

const Tours = () => (
  <Layout>
    <section className="gradient-navy section-padding">
      <div className="container-custom text-center">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-4">
          Voyages <span className="text-gradient-gold">Organisés</span>
        </motion.h1>
        <p className="text-primary-foreground/70 max-w-xl mx-auto">Des circuits touristiques soigneusement conçus pour des expériences inoubliables</p>
      </div>
    </section>

    <section className="section-padding bg-background">
      <div className="container-custom">
        <div className="space-y-8">
          {tours.map((t, i) => (
            <motion.div
              key={t.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-card rounded-xl overflow-hidden border border-border card-hover flex flex-col lg:flex-row"
            >
              <div className="lg:w-2/5 h-64 lg:h-auto">
                <img src={t.img} alt={t.title} loading="lazy" className="w-full h-full object-cover" width={800} height={600} />
              </div>
              <div className="lg:w-3/5 p-6 lg:p-8 flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-bold text-2xl mb-2">{t.title}</h3>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1"><MapPin className="h-4 w-4 text-gold" /> {t.destination}</span>
                    <span className="flex items-center gap-1"><Clock className="h-4 w-4 text-gold" /> {t.duration}</span>
                    <span className="flex items-center gap-1"><Users className="h-4 w-4 text-gold" /> {t.group}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {t.highlights.map((h) => (
                      <span key={h} className="text-xs bg-secondary text-secondary-foreground px-3 py-1 rounded-full">{h}</span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">À partir de</p>
                    <p className="text-2xl font-bold text-gold">{t.price}</p>
                  </div>
                  <Button className="bg-gold text-accent-foreground hover:bg-gold-light font-semibold px-8" onClick={() => openReservation(`${t.title} – ${t.destination} (${t.duration})`)}>
                    Réserver
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Tours;
