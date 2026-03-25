import { motion } from "framer-motion";
import { Shield, Heart, Globe, Award } from "lucide-react";
import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";

const values = [
  { icon: Shield, title: "Confiance", desc: "Plus de 10 ans d'expérience dans le secteur du tourisme" },
  { icon: Heart, title: "Passion", desc: "Une équipe passionnée dédiée à votre satisfaction" },
  { icon: Globe, title: "Expertise", desc: "Connaissance approfondie des destinations mondiales" },
  { icon: Award, title: "Qualité", desc: "Des services premium aux meilleurs prix du marché" },
];

const team = [
  { name: "Karim Benali", role: "Directeur Général", initials: "KB" },
  { name: "Amina Hadj", role: "Responsable Umrah & Hajj", initials: "AH" },
  { name: "Youcef Mrad", role: "Responsable Vols", initials: "YM" },
  { name: "Sara Boudjema", role: "Chargée Clientèle", initials: "SB" },
];

const About = () => (
  <Layout>
    <section className="gradient-navy section-padding">
      <div className="container-custom text-center">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-4">
          À propos de <span className="text-gradient-gold">Rihla Voyages</span>
        </motion.h1>
        <p className="text-primary-foreground/70 max-w-xl mx-auto">Votre partenaire de voyage depuis plus de 10 ans</p>
      </div>
    </section>

    <section className="section-padding bg-background">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-display font-bold mb-6">Notre Histoire</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Fondée en 2014, Rihla Voyages est née de la passion de rendre le voyage accessible et agréable pour tous. Ce qui a commencé comme une petite agence locale est devenu un acteur majeur du tourisme en Algérie.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Spécialisés dans les voyages organisés, les pèlerinages Umrah & Hajj, et l'assistance visa, nous avons accompagné plus de 15 000 voyageurs vers leurs destinations de rêve.
            </p>
          </motion.div>
        </div>

        <SectionTitle title="Nos Valeurs" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center p-6 bg-card rounded-xl border border-border card-hover"
            >
              <div className="w-14 h-14 rounded-full gradient-gold flex items-center justify-center mx-auto mb-4">
                <v.icon className="h-7 w-7 text-accent-foreground" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">{v.title}</h3>
              <p className="text-muted-foreground text-sm">{v.desc}</p>
            </motion.div>
          ))}
        </div>

        <SectionTitle title="Notre Équipe" subtitle="Des professionnels dévoués à votre service" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center p-6 bg-card rounded-xl border border-border card-hover"
            >
              <div className="w-20 h-20 rounded-full gradient-gold flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-accent-foreground">{t.initials}</span>
              </div>
              <h3 className="font-display font-semibold">{t.name}</h3>
              <p className="text-muted-foreground text-sm">{t.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default About;
