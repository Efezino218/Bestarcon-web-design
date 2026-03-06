import { motion } from "framer-motion";
import { CheckCircle, Award, Globe, Users } from "lucide-react";
import aboutHero from "@/assets/about-hero.jpg";
import manpower from "@/assets/manpower2.png";

const values = [
  { icon: Award, title: "Quality", description: "We deliver only top-quality products and services to strengthen our bond with customers." },
  { icon: Globe, title: "Reliability", description: "Trusted by foreign and local companies with a proven track record of excellence." },
  { icon: Users, title: "Partnership", description: "We work closely with manufacturers and clients to provide tailored solutions." },
];

const About = () => {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center">
        <div className="absolute inset-0">
          <img src={aboutHero} alt="About Bestarcon" className="w-full h-full object-cover" />
          <div className="absolute inset-0 hero-overlay" />
        </div>
        <div className="container relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-primary-foreground/80 font-medium text-sm tracking-widest uppercase mb-3">About Us</p>
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground">Who We Are</h1>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Delivering Excellence Since Day One</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Bestarcon Integrated Services is a registered limited liability company with RC No 1840209. We specialize in Engineering Services, Automotive Services, and Manpower Supply — providing comprehensive solutions to businesses across Nigeria and beyond.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We deal in all kinds of equipment, spare parts for Japanese & American vehicles, heavy duty machinery, and luxury affordable cars including Mercedes Benz, Lexus, BMW, Ford, Toyota, and more.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Our manpower supply division provides skilled and unskilled labour to foreign and local companies, supporting project-based teams and contract staffing needs.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {["RC No 1840209", "10+ Years Experience", "50+ Partners", "Nationwide Coverage"].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.img
              src={manpower}
              alt="Our team"
              className="rounded-2xl card-shadow"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-muted-foreground">The principles that guide everything we do at Bestarcon.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-card rounded-2xl p-8 card-shadow text-center"
              >
                <div className="w-14 h-14 rounded-xl hero-gradient flex items-center justify-center mx-auto mb-5">
                  <v.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="font-heading font-bold text-lg mb-2">{v.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{v.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
