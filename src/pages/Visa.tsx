import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Clock, Check, Send } from "lucide-react";
import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

const visaCountries = [
  { country: "Turquie", type: "E-Visa", delay: "3-5 jours", docs: ["Passeport valide", "Photo d'identité", "Réservation hôtel"] },
  { country: "France (Schengen)", type: "Visa court séjour", delay: "15-20 jours", docs: ["Passeport valide", "Photos", "Justificatif hébergement", "Relevé bancaire", "Assurance voyage"] },
  { country: "Arabie Saoudite", type: "Visa Umrah/Touristique", delay: "5-7 jours", docs: ["Passeport valide", "Photos", "Certificat vaccinal", "Réservation"] },
  { country: "Malaisie", type: "E-Visa / Visa on arrival", delay: "3-5 jours", docs: ["Passeport valide", "Photo", "Billet retour"] },
  { country: "Maroc", type: "Exempt de visa", delay: "Immédiat", docs: ["Passeport valide (6 mois)"] },
  { country: "Émirats Arabes Unis", type: "Visa touristique", delay: "3-5 jours", docs: ["Passeport valide", "Photo", "Réservation hôtel", "Billet A/R"] },
];

const Visa = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Votre demande a été envoyée ! Nous vous contacterons sous 24h.");
  };

  return (
    <Layout>
      <section className="gradient-navy section-padding">
        <div className="container-custom text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-4">
            Visa & <span className="text-gradient-gold">Documents</span>
          </motion.h1>
          <p className="text-primary-foreground/70 max-w-xl mx-auto">Assistance complète pour l'obtention de votre visa</p>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom">
          <SectionTitle title="Visas par pays" subtitle="Informations et documents requis pour chaque destination" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {visaCountries.map((v, i) => (
              <motion.div
                key={v.country}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-xl p-6 border border-border card-hover"
              >
                <h3 className="font-display font-bold text-lg mb-2">{v.country}</h3>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <span className="flex items-center gap-1"><FileText className="h-4 w-4 text-gold" /> {v.type}</span>
                  <span className="flex items-center gap-1"><Clock className="h-4 w-4 text-gold" /> {v.delay}</span>
                </div>
                <ul className="space-y-2">
                  {v.docs.map((d) => (
                    <li key={d} className="flex items-center gap-2 text-sm">
                      <Check className="h-3 w-3 text-green-deep flex-shrink-0" /> {d}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <SectionTitle title="Demande de visa" subtitle="Remplissez le formulaire et nous nous occupons du reste" />
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto bg-card rounded-xl p-6 md:p-8 border border-border"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <Input placeholder="Nom complet" required />
              <Input type="email" placeholder="Email" required />
              <Input type="tel" placeholder="Téléphone" required />
              <Select>
                <SelectTrigger><SelectValue placeholder="Pays de destination" /></SelectTrigger>
                <SelectContent>
                  {visaCountries.map((v) => (
                    <SelectItem key={v.country} value={v.country}>{v.country}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Textarea placeholder="Message ou informations complémentaires" className="mb-6" rows={4} />
            <Button type="submit" className="w-full bg-gold text-accent-foreground hover:bg-gold-light font-semibold py-6">
              <Send className="mr-2 h-5 w-5" /> Envoyer la demande
            </Button>
          </motion.form>
        </div>
      </section>
    </Layout>
  );
};

export default Visa;
