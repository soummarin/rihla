import { useState } from "react";
import { FileText, Clock, Check, Send, MessageCircle } from "lucide-react";
import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { openReservation } from "@/lib/reservation";

const visaCountries = [
  { country: "Turquie", type: "E-Visa", delay: "3-5 jours", docs: ["Passeport valide", "Photo d'identité", "Réservation hôtel"] },
  { country: "France (Schengen)", type: "Visa court séjour", delay: "15-20 jours", docs: ["Passeport valide", "Photos", "Justificatif hébergement", "Relevé bancaire", "Assurance voyage"] },
  { country: "Arabie Saoudite", type: "Visa Umrah/Touristique", delay: "5-7 jours", docs: ["Passeport valide", "Photos", "Certificat vaccinal", "Réservation"] },
  { country: "Malaisie", type: "E-Visa / Visa on arrival", delay: "3-5 jours", docs: ["Passeport valide", "Photo", "Billet retour"] },
  { country: "Maroc", type: "Exempt de visa", delay: "Immédiat", docs: ["Passeport valide (6 mois)"] },
  { country: "Émirats Arabes Unis", type: "Visa touristique", delay: "3-5 jours", docs: ["Passeport valide", "Photo", "Réservation hôtel", "Billet A/R"] },
];

const Visa = () => {
  const [selectedCountry, setSelectedCountry] = useState<string>("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Votre demande a été envoyée ! Notre équipe vous contactera sous 24h.");
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
    setSelectedCountry("");
  };

  const handleSelectCountry = (country: string) => {
    setSelectedCountry(country);
    const formElement = document.getElementById("visa-form");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Layout>
      <section className="gradient-navy section-padding">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-4">
            Visa & <span className="text-gradient-gold">Documents</span>
          </h1>
          <p className="text-primary-foreground/70 max-w-xl mx-auto">Assistance complète pour l'obtention de votre visa</p>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom">
          <SectionTitle title="Visas par pays" subtitle="Informations et documents requis pour chaque destination" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {visaCountries.map((v) => (
              <div
                key={v.country}
                className="bg-card rounded-xl p-6 border border-border card-hover flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-display font-bold text-lg mb-2">{v.country}</h3>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1"><FileText className="h-4 w-4 text-gold" /> {v.type}</span>
                    <span className="flex items-center gap-1"><Clock className="h-4 w-4 text-gold" /> {v.delay}</span>
                  </div>
                  <ul className="space-y-2 mb-6">
                    {v.docs.map((d) => (
                      <li key={d} className="flex items-center gap-2 text-sm">
                        <Check className="h-3 w-3 text-green-deep flex-shrink-0" /> {d}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex gap-2 pt-4 border-t border-border">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 text-xs"
                    onClick={() => handleSelectCountry(v.country)}
                  >
                    Formulaire
                  </Button>
                  <Button
                    size="sm"
                    className="bg-primary text-primary-foreground hover:bg-navy-light text-xs"
                    onClick={() => openReservation(`Assistance Visa ${v.country} (${v.type})`)}
                  >
                    <MessageCircle className="h-3 w-3 mr-1" /> WhatsApp
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <SectionTitle title="Demande de visa" subtitle="Remplissez le formulaire et nous nous occupons du reste" />
          <form
            id="visa-form"
            onSubmit={handleSubmit}
            className="max-w-2xl mx-auto bg-card rounded-xl p-6 md:p-8 border border-border shadow-sm"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <Input
                placeholder="Nom complet"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <Input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Input
                type="tel"
                placeholder="Téléphone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
              <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                <SelectTrigger><SelectValue placeholder="Pays de destination" /></SelectTrigger>
                <SelectContent>
                  {visaCountries.map((v) => (
                    <SelectItem key={v.country} value={v.country}>{v.country}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Textarea
              placeholder="Message ou informations complémentaires (ex: dates souhaitées, type de séjour...)"
              className="mb-6"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <Button type="submit" className="w-full bg-gold text-accent-foreground hover:bg-gold-light font-semibold py-6">
              <Send className="mr-2 h-5 w-5" /> Envoyer la demande
            </Button>
          </form>
        </div>
      </section>
    </Layout>
  );
};

export default Visa;
