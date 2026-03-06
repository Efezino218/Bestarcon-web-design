import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Car, Wrench, Users, CheckCircle, ChevronRight } from "lucide-react";
import heroBanner from "@/assets/hero-banner.jpg";
import luxuryCars from "@/assets/luxury-cars.jpg";
import spareParts from "@/assets/spare-parts.jpg";
import manpower from "@/assets/manpower.jpg";
import engineering from "@/assets/engineering.jpg";
import heavyDutyBg from "@/assets/heavy-duty-bg.png";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.15, duration: 0.5, ease: "easeOut" as const },
  }),
};

const services = [
  {
    icon: Car,
    title: "Luxury & Affordable Vehicles",
    description: "Dealers on all kinds of luxury affordable cars — Mercedes Benz, Lexus, BMW, Ford, Toyota and more.",
    image: luxuryCars,
    link: "/categories/vehicles",
  },
  {
    icon: Wrench,
    title: "Spare Parts & Equipment",
    description: "Wide range of spare parts for Japanese & American vehicles, heavy duty equipment components.",
    image: spareParts,
    link: "/categories/spare-parts",
  },
  {
    icon: Users,
    title: "Manpower Supply",
    description: "Skilled and unskilled labour, contract staffing, and project-based teams for foreign and local companies.",
    image: manpower,
    link: "/categories/manpower",
  },
];

const stats = [
  { value: "500+", label: "Vehicles Sold" },
  { value: "200+", label: "Parts Available" },
  { value: "50+", label: "Partner Companies" },
  { value: "10+", label: "Years Experience" },
];

const Index = () => {
  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBanner} alt="Bestarcon Integrated Services - Engineering and Automotive" className="w-full h-full object-cover" />
          <div className="absolute inset-0 hero-overlay" />
        </div>
        <div className="container relative z-10 py-20">
          <motion.div
            className="max-w-2xl"
            initial="hidden"
            animate="visible"
          >
            <motion.p variants={fadeUp} custom={0} className="text-primary-foreground/80 font-medium text-sm tracking-widest uppercase mb-4">
              Engineering • Automotive • Manpower
            </motion.p>
            <motion.h1 variants={fadeUp} custom={1} className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
              Your Trusted Partner in{" "}
              <span className="text-accent">Integrated Services</span>
            </motion.h1>
            {/* <motion.p variants={fadeUp} custom={2} className="text-primary-foreground/80 text-lg md:text-xl leading-relaxed mb-8 max-w-lg">
              Bestarcon delivers excellence in engineering services, automotive solutions, and manpower supply to foreign and local companies across Nigeria.
            </motion.p> */}
            <motion.div variants={fadeUp} custom={3} className="flex flex-wrap gap-4">
              <Link to="/services">
                <Button variant="hero" size="lg" className="text-base px-8">
                  Our Services <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="heroOutline" size="lg" className="text-base px-8">
                  Contact Us
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="hero-gradient py-8">
        <div className="container grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground">{stat.value}</div>
              <div className="text-primary-foreground/70 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Who we are */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-3">Who We Are</p>
              <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-6">
                Delivering Excellence to Our Customers
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Bestarcon Integrated Services is a registered limited liability company (RC No 1840209) that deals in Engineering Services, Automotive Services, and Manpower Supply. We have vendered services to foreign and local companies with a track record of reliability and quality.
              </p>
              <div className="space-y-3 mb-8">
                {["Top-quality vehicles and spare parts", "Skilled & unskilled labour supply", "Engineering solutions for all industries", "Trusted by foreign & local companies"].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <Link to="/about">
                <Button variant="default" size="lg">
                  Learn More <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <img src={engineering} alt="Engineering services" className="rounded-2xl card-shadow w-full" />
              <div className="absolute -bottom-6 -left-6 bg-card rounded-xl card-shadow p-5 hidden md:block">
                <div className="text-3xl font-bold text-primary">RC 1840209</div>
                <div className="text-sm text-muted-foreground">Registered Company</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-20 md:py-28 bg-muted/50">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-3">What We Offer</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Service Categories</h2>
            <p className="text-muted-foreground">Comprehensive solutions across automotive, engineering, and workforce management sectors.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
              >
                <Link to={service.link} className="group block bg-card rounded-2xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-300">
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 w-12 h-12 rounded-xl hero-gradient flex items-center justify-center">
                      <service.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading font-bold text-lg mb-2 group-hover:text-primary transition-colors">{service.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">{service.description}</p>
                    <span className="text-primary font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                      Explore <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <Gallery />

      {/* Testimonials */}
      <Testimonials />

      {/* Heavy Duty Equipment Banner */}
      <section className="relative py-28 md:py-36 overflow-hidden">
        <div className="absolute inset-0">
          <img src={heavyDutyBg} alt="Heavy duty equipment and parts" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/70" />
        </div>
        <div className="container relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-5">
              Heavy Duty Equipment & Parts
            </h2>
            <p className="text-primary-foreground/80 text-lg md:text-xl leading-relaxed mb-8">
              We work closely with manufacturers to provide you with a large range of heavy duty equipment, tractors, spare parts, and components.
            </p>
            <Link to="/categories/spare-parts">
              <Button variant="secondary" size="lg" className="text-base px-8 font-semibold">
                View Parts & Equipment <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="hero-gradient rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-96 h-96 bg-background rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-background rounded-full translate-y-1/2 -translate-x-1/2" />
            </div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">Ready to Get Started?</h2>
              <p className="text-primary-foreground/80 text-lg max-w-xl mx-auto mb-8">
                Whether you need luxury vehicles, spare parts, or skilled manpower — Bestarcon has you covered.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/contact">
                  <Button variant="secondary" size="lg" className="text-base px-8 font-semibold">
                    Contact Us Today
                  </Button>
                </Link>
                <a href="tel:08036135713">
                  <Button variant="heroOutline" size="lg" className="text-base px-8">
                    Call: 08036135713
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
