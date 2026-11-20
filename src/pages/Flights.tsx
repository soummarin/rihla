import { useState } from "react";
import { Plane, Calendar, Users, Search, ArrowRight, RotateCcw } from "lucide-react";
import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { openReservation } from "@/lib/reservation";

const popularFlights = [
  { from: "Alger", to: "Istanbul", price: "45 000 DA", airline: "Turkish Airlines", duration: "3h 30" },
  { from: "Alger", to: "Paris", price: "55 000 DA", airline: "Air Algérie", duration: "2h 15" },
  { from: "Alger", to: "Dubai", price: "75 000 DA", airline: "Emirates", duration: "6h 45" },
  { from: "Alger", to: "Casablanca", price: "28 000 DA", airline: "Royal Air Maroc", duration: "2h 00" },
  { from: "Alger", to: "Jeddah", price: "85 000 DA", airline: "Saudia", duration: "5h 30" },
  { from: "Alger", to: "Kuala Lumpur", price: "130 000 DA", airline: "Qatar Airways", duration: "14h 00" },
];

const Flights = () => {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState(1);

  const filteredFlights = popularFlights.filter((f) => {
    const matchFrom = !from.trim() || f.from.toLowerCase().includes(from.toLowerCase().trim());
    const matchTo = !to.trim() || f.to.toLowerCase().includes(to.toLowerCase().trim());
    return matchFrom && matchTo;
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const resultsElement = document.getElementById("flights-results");
    if (resultsElement) {
      resultsElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleReset = () => {
    setFrom("");
    setTo("");
    setDate("");
    setPassengers(1);
  };

  return (
    <Layout>
      <section className="gradient-navy section-padding">
        <div className="container-custom">
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-4">
              Vols & <span className="text-gradient-gold">Réservations</span>
            </h1>
            <p className="text-primary-foreground/70 max-w-xl mx-auto">Trouvez les meilleurs vols aux prix les plus compétitifs</p>
          </div>

          <form
            onSubmit={handleSearch}
            className="bg-card rounded-xl p-6 md:p-8 shadow-xl max-w-4xl mx-auto"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <div>
                <label className="text-sm font-medium text-muted-foreground mb-1 block">Départ</label>
                <div className="relative">
                  <Plane className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Ville de départ (ex: Alger)" value={from} onChange={(e) => setFrom(e.target.value)} className="pl-10" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground mb-1 block">Arrivée</label>
                <div className="relative">
                  <Plane className="absolute left-3 top-3 h-4 w-4 text-muted-foreground rotate-90" />
                  <Input placeholder="Ville d'arrivée (ex: Istanbul)" value={to} onChange={(e) => setTo(e.target.value)} className="pl-10" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground mb-1 block">Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="pl-10" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground mb-1 block">Passagers</label>
                <div className="relative">
                  <Users className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input type="number" min={1} value={passengers} onChange={(e) => setPassengers(Number(e.target.value) || 1)} className="pl-10" />
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button type="submit" className="flex-1 bg-gold text-accent-foreground hover:bg-gold-light font-semibold py-6">
                <Search className="mr-2 h-5 w-5" /> Rechercher des vols
              </Button>
              {(from || to || date) && (
                <Button type="button" variant="outline" onClick={handleReset} className="py-6">
                  <RotateCcw className="mr-2 h-4 w-4" /> Réinitialiser
                </Button>
              )}
            </div>
          </form>
        </div>
      </section>

      <section id="flights-results" className="section-padding bg-background">
        <div className="container-custom">
          <SectionTitle
            title={from || to ? "Résultats de recherche" : "Vols Populaires"}
            subtitle={from || to ? `Affichage des vols correspondants à vos critères` : "Les destinations les plus demandées au départ d'Algérie"}
          />

          {filteredFlights.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredFlights.map((f, i) => (
                <div
                  key={`${f.from}-${f.to}-${i}`}
                  className="bg-card rounded-xl p-6 border border-border card-hover"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="font-display font-bold text-lg">{f.from}</p>
                      <p className="text-muted-foreground text-sm">{f.airline}</p>
                    </div>
                    <ArrowRight className="h-5 w-5 text-gold" />
                    <div className="text-right">
                      <p className="font-display font-bold text-lg">{f.to}</p>
                      <p className="text-muted-foreground text-sm">{f.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <span className="text-gold font-bold text-lg">{f.price}</span>
                    <Button size="sm" className="bg-primary text-primary-foreground hover:bg-navy-light" onClick={() => openReservation(`Vol ${f.from} → ${f.to} (${f.airline})`)}>Réserver</Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-card rounded-xl border border-border p-8 max-w-xl mx-auto">
              <Plane className="h-12 w-12 text-gold mx-auto mb-4" />
              <h3 className="text-xl font-bold font-display mb-2">Aucun vol direct correspondant</h3>
              <p className="text-muted-foreground text-sm mb-6">
                Nous trouvons tous les vols sur mesure avec escales ou dates spécifiques. Contactez notre équipe directement !
              </p>
              <Button
                className="bg-gold text-accent-foreground hover:bg-gold-light font-semibold"
                onClick={() => openReservation(`Demande personnalisée de vol : De ${from || "Algérie"} vers ${to || "l'étranger"}`)}
              >
                Demander un devis sur mesure
              </Button>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Flights;
