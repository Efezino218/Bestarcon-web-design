import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowLeft } from "lucide-react";
import luxuryCars from "@/assets/luxury-cars.jpg";
import MercedesBenz from "@/assets/Mercedes-Benz.png";
import lexus from "@/assets/Lexus.png";
import bmw from "@/assets/BMW.png";
import ford from "@/assets/Ford.png";
import toyota from "@/assets/Toyota.png";
import moreCars from "@/assets/more-cars.png";
import spareParts from "@/assets/spare-parts.jpg";
import japaneseParts from "@/assets/Japanese-Parts.png";
import americanParts from "@/assets/American-Parts.png";
import heavyParts from "@/assets/Heavy-Duty-Parts.png";
import equipmentComponents from "@/assets/Equipment-Components.png";
import manpower from "@/assets/manpower.jpg";
import skilledLabour from "@/assets/skilled-labour.png";
import unskilledLabour from "@/assets/unskilled-labour.png";
import contractStaffing from "@/assets/contract-staffing.png";
import projectTeams from "@/assets/project-teams.png";
import engineering from "@/assets/engineering.jpg";

const categoryData: Record<string, {
  title: string;
  subtitle: string;
  description: string;
  heroImage: string;
  items: { name: string; description: string; image: string }[];
}> = {
  vehicles: {
    title: "Luxury & Affordable Vehicles",
    subtitle: "Premium Vehicle Sales",
    description: "We deal on all kinds of luxury affordable cars from top global brands. Whether you're looking for elegance, performance, or reliability — Bestarcon has the right vehicle for you.",
    heroImage: luxuryCars,
    items: [
      { name: "Mercedes Benz", description: "Luxury sedans, SUVs, and coupes from Mercedes Benz. Timeless elegance meets modern engineering.", image: MercedesBenz },
      { name: "Lexus", description: "Premium Japanese luxury vehicles known for reliability and comfort. Wide range of models available.", image: lexus },
      { name: "BMW", description: "The ultimate driving machines. Performance, luxury, and innovation in every model.", image: bmw },
      { name: "Ford", description: "American engineering excellence. From trucks to SUVs, built tough for Nigerian roads.", image: ford },
      { name: "Toyota", description: "The world's most reliable vehicles. From Camry to Land Cruiser — built to last.", image: toyota },
      { name: "And More", description: "We source vehicles from various brands to meet your specific requirements and budget.", image: moreCars },
    ],
  },
  "spare-parts": {
    title: "Spare Parts & Equipment",
    subtitle: "Quality Parts Supply",
    description: "We provide a comprehensive range of spare parts and equipment for Japanese & American vehicles, heavy duty machinery, and industrial equipment.",
    heroImage: spareParts,
    items: [
      { name: "Japanese Vehicle Parts", description: "Genuine and aftermarket parts for Toyota, Honda, Nissan, Mitsubishi and other Japanese brands.", image: japaneseParts },
      { name: "American Vehicle Parts", description: "Quality parts for Ford, Chevrolet, Jeep, and other American vehicle brands.", image: americanParts },
      { name: "Heavy Duty Parts", description: "Parts for construction equipment, tractors, excavators, and heavy machinery.", image: heavyParts },
      { name: "Equipment Components", description: "Industrial equipment components, hydraulic systems, engines, and transmission parts.", image: equipmentComponents },
    ],
  },
  manpower: {
    title: "Manpower Supply",
    subtitle: "Workforce Solutions",
    description: "We provide skilled and unskilled labour to foreign and local companies across Nigeria. Our workforce solutions are tailored to meet your project needs.",
    heroImage: manpower,
    items: [
      { name: "Skilled Labour", description: "Experienced engineers, technicians, welders, electricians, and other skilled professionals.", image: skilledLabour },
      { name: "Unskilled Labour", description: "Reliable workforce for general duties, loading, cleaning, and other manual tasks.", image: unskilledLabour },
      { name: "Contract Staffing", description: "Flexible staffing solutions for short-term and long-term contracts across industries.", image: contractStaffing },
      { name: "Project-Based Teams", description: "Complete project teams assembled for specific engineering and construction projects.", image: projectTeams },
    ],
  },
};

const CategoryPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const category = slug ? categoryData[slug] : null;

  if (!category) {
    return (
      <div className="container py-20 text-center">
        <h1 className="text-3xl font-bold mb-4">Category Not Found</h1>
        <Link to="/"><Button>Back to Home</Button></Link>
      </div>
    );
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center">
        <div className="absolute inset-0">
          <img src={category.heroImage} alt={category.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 hero-overlay" />
        </div>
        <div className="container relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-primary-foreground/80 font-medium text-sm tracking-widest uppercase mb-3">{category.subtitle}</p>
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground">{category.title}</h1>
          </motion.div>
        </div>
      </section>

      {/* Description */}
      <section className="py-12 border-b">
        <div className="container flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-muted-foreground leading-relaxed">{category.description}</p>
          </div>
          <Link to="/services">
            <Button variant="outline" className="shrink-0">
              <ArrowLeft className="w-4 h-4 mr-1" /> All Services
            </Button>
          </Link>
        </div>
      </section>

      {/* Items Grid */}
      <section className="py-20">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {category.items.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-card rounded-2xl overflow-hidden card-shadow hover:card-shadow-hover transition-all"
              >
                <div className="h-52 overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="font-heading font-bold text-lg mb-2">{item.name}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-muted/50">
        <div className="container text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Interested in {category.title}?</h2>
          <p className="text-muted-foreground max-w-lg mx-auto mb-8">Contact us for pricing, availability, and custom requests.</p>
          <Link to="/contact">
            <Button variant="hero" size="lg">
              Get a Quote <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default CategoryPage;
