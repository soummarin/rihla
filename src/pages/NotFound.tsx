import { Link } from "react-router-dom";
import { Compass } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  return (
    <Layout>
      <div className="min-h-[70vh] flex items-center justify-center section-padding bg-background">
        <div className="text-center max-w-md mx-auto">
          <div className="w-20 h-20 rounded-full gradient-gold flex items-center justify-center mx-auto mb-6">
            <Compass className="h-10 w-10 text-accent-foreground animate-spin-slow" />
          </div>
          <h1 className="text-6xl font-display font-bold text-primary mb-3">404</h1>
          <h2 className="text-2xl font-bold mb-3">Destination introuvable</h2>
          <p className="text-muted-foreground mb-8">
            La page ou la destination que vous recherchez n'existe pas ou a été déplacée.
          </p>
          <Button asChild className="bg-gold text-accent-foreground hover:bg-gold-light font-semibold px-8 py-6">
            <Link to="/">Retour à l'accueil</Link>
          </Button>
        </div>
      </div>
    </Layout>
  );
};

export default NotFound;
