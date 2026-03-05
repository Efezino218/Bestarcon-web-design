import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Car, Wrench, Users, Cog, Truck, HardHat, ArrowRight } from "lucide-react";
import heroBanner from "@/assets/hero-banner.jpg";
import luxuryCars from "@/assets/luxury-cars.jpg";
import spareParts from "@/assets/spare-parts.jpg";
import manpower from "@/assets/manpower.jpg";

const services = [
  {
    icon: Car, title: "Vehicle Sales", image: luxuryCars,
    description: "Dealers on all kinds of luxury affordable cars — Mercedes Benz, Lexus, BMW, Ford, Toyota and more. We provide quality vehicles at competitive prices.",
    link: "/categories/vehicles",
  },
  {
    icon: Wrench, title: "Spare Parts Supply", image: spareParts,
    description: "Wide range of spare parts for Japanese & American vehicles, heavy duty parts, and equipment components from trusted manufacturers.",
    link: "/categories/spare-parts",
  },
  {
    icon: Users, title: "Manpower Supply", image: manpower,
    description: "Skilled and unskilled labour, contract staffing, and project-based teams for foreign and local companies across Nigeria.",
    link: "/categories/manpower",
  },
  {
    icon: Cog, title: "Engineering Services",
    description: "Comprehensive engineering solutions tailored for the construction, mining, and industrial sectors.",
  },
  {
    icon: Truck, title: "Heavy Duty Equipment",
    description: "Supply and maintenance of heavy duty machinery including tractors, excavators, cranes, and more.",
  },
  {
    icon: HardHat, title: "Equipment Rental",
    description: "Quick and easy rentals of heavy duty equipment at competitive prices. Get your project done safely.",
  },
];

const Services = () => {
  return (
    <div>
      <section className="relative h-[50vh] min-h-[400px] flex items-center">
        <div className="absolute inset-0">
          <img src={heroBanner} alt="Our Services" className="w-full h-full object-cover" />
          <div className="absolute inset-0 hero-overlay" />
        </div>
        <div className="container relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-primary-foreground/80 font-medium text-sm tracking-widest uppercase mb-3">What We Do</p>
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground">Our Services</h1>
          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Comprehensive Solutions</h2>
            <p className="text-muted-foreground">From automotive to engineering and workforce — we deliver end-to-end integrated services.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-card rounded-2xl overflow-hidden card-shadow hover:card-shadow-hover transition-all"
              >
                {s.image && (
                  <div className="h-48 overflow-hidden">
                    <img src={s.image} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                )}
                <div className="p-6">
                  <div className="w-12 h-12 rounded-xl hero-gradient flex items-center justify-center mb-4">
                    <s.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="font-heading font-bold text-lg mb-2">{s.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{s.description}</p>
                  {s.link && (
                    <Link to={s.link} className="text-primary font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                      View Category <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-muted/50">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Need Our Services?</h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Contact us today to discuss your requirements. We are ready to provide quality solutions tailored to your needs.
          </p>
          <Link to="/contact">
            <Button variant="hero" size="lg" className="text-base px-8">
              Get in Touch <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;
