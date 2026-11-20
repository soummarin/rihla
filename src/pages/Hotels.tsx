import { useState } from "react";
import { Star, MapPin, Filter, Hotel as HotelIcon } from "lucide-react";
import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import istanbulImg from "@/assets/istanbul.jpg";
import marocImg from "@/assets/maroc.jpg";
import parisImg from "@/assets/paris.jpg";
import malaysiaImg from "@/assets/malaysia.jpg";
import umrahImg from "@/assets/umrah-hero.jpg";
import { openReservation } from "@/lib/reservation";

const hotels = [
  { name: "Grand Hyatt Istanbul", city: "Istanbul", stars: 5, price: "18 000 DA/nuit", amenities: ["Spa", "Piscine", "Wi-Fi"], img: istanbulImg },
  { name: "Sofitel Marrakech", city: "Marrakech", stars: 5, price: "22 000 DA/nuit", amenities: ["Golf", "Spa", "Restaurant"], img: marocImg },
  { name: "Hilton Paris Opéra", city: "Paris", stars: 4, price: "25 000 DA/nuit", amenities: ["Centre-ville", "Wi-Fi", "Gym"], img: parisImg },
  { name: "Pullman KL City Centre", city: "Kuala Lumpur", stars: 5, price: "15 000 DA/nuit", amenities: ["Piscine", "Vue KLCC", "Spa"], img: malaysiaImg },
  { name: "Mövenpick Jeddah", city: "Jeddah", stars: 4, price: "20 000 DA/nuit", amenities: ["Proche Haram", "Wi-Fi", "Restaurant"], img: umrahImg },
  { name: "Four Seasons Dubai", city: "Dubai", stars: 5, price: "35 000 DA/nuit", amenities: ["Plage privée", "Spa", "Piscine"], img: istanbulImg },
];

const Hotels = () => {
  const [search, setSearch] = useState("");
  const [starFilter, setStarFilter] = useState("all");

  const filtered = hotels.filter((h) => {
    const matchSearch = h.name.toLowerCase().includes(search.toLowerCase()) || h.city.toLowerCase().includes(search.toLowerCase());
    const matchStars = starFilter === "all" || h.stars === Number(starFilter);
    return matchSearch && matchStars;
  });

  return (
    <Layout>
      <section className="gradient-navy section-padding">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-4">
            Hôtels & <span className="text-gradient-gold">Hébergement</span>
          </h1>
          <p className="text-primary-foreground/70 max-w-xl mx-auto">Les meilleurs hôtels sélectionnés pour votre confort</p>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <Input placeholder="Rechercher un hôtel ou une ville..." value={search} onChange={(e) => setSearch(e.target.value)} className="flex-1" />
            <Select value={starFilter} onValueChange={setStarFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Étoiles" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les étoiles</SelectItem>
                <SelectItem value="5">5 étoiles</SelectItem>
                <SelectItem value="4">4 étoiles</SelectItem>
                <SelectItem value="3">3 étoiles</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((h) => (
                <div
                  key={h.name}
                  className="bg-card rounded-xl overflow-hidden border border-border card-hover flex flex-col justify-between"
                >
                  <div>
                    <div className="h-48 overflow-hidden">
                      <img src={h.img} alt={h.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-300 hover:scale-105" width={800} height={600} />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-1 mb-2">
                        {Array.from({ length: h.stars }).map((_, j) => (
                          <Star key={j} className="h-4 w-4 fill-gold text-gold" />
                        ))}
                      </div>
                      <h3 className="font-display font-bold text-lg mb-1">{h.name}</h3>
                      <p className="flex items-center gap-1 text-muted-foreground text-sm mb-3">
                        <MapPin className="h-3 w-3" /> {h.city}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {h.amenities.map((a) => (
                          <span key={a} className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-full">{a}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-0 flex items-center justify-between border-t border-border mt-auto pt-4">
                    <span className="text-gold font-bold">{h.price}</span>
                    <Button size="sm" className="bg-primary text-primary-foreground hover:bg-navy-light" onClick={() => openReservation(`Hôtel ${h.name} – ${h.city}`)}>Réserver</Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-card rounded-xl border border-border p-8 max-w-xl mx-auto">
              <HotelIcon className="h-12 w-12 text-gold mx-auto mb-4" />
              <h3 className="text-xl font-bold font-display mb-2">Aucun hôtel trouvé</h3>
              <p className="text-muted-foreground text-sm mb-6">
                Aucun établissement ne correspond à votre filtre actuel. Essayez une autre recherche ou contactez-nous pour un hôtel sur mesure.
              </p>
              <Button
                variant="outline"
                onClick={() => { setSearch(""); setStarFilter("all"); }}
              >
                Réinitialiser la recherche
              </Button>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Hotels;
