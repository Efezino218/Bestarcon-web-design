import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import heroBanner from "@/assets/hero-banner.jpg";

const nigeriaFlag = "https://flagcdn.com/w80/ng.png";
const usFlag = "https://flagcdn.com/w80/us.png";

const testimonials = [
  {
    name: "Adebayo Ogunlade",
    role: "Fleet Manager, Lagos",
    flag: nigeriaFlag,
    text: "Bestarcon delivered top-quality vehicles for our fleet at very competitive prices. Their professionalism and reliability made the entire process seamless. Highly recommended!",
  },
  {
    name: "Oghenetega Ufuoma",
    role: "Operations Director, Warri",
    flag: nigeriaFlag,
    text: "We have been sourcing heavy duty spare parts from Bestarcon for over 3 years now. Their parts are genuine, and delivery is always on time. A trusted partner indeed.",
  },
  {
    name: "Abdulkarim Suleiman",
    role: "Project Coordinator, Abuja",
    flag: nigeriaFlag,
    text: "The manpower supply from Bestarcon has been instrumental to our construction projects. Skilled, dedicated workers delivered on schedule every single time.",
  },
  {
    name: "Michael Thompson",
    role: "Procurement Officer, Houston",
    flag: usFlag,
    text: "Working with Bestarcon from the US was smooth and professional. They handled our equipment sourcing in Nigeria efficiently. Great communication and trustworthy service.",
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const go = (dir: number) => {
    setDirection(dir);
    setCurrent((prev) => (prev + dir + testimonials.length) % testimonials.length);
  };

  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img src={heroBanner} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/85 via-primary/90 to-primary/85" />
      </div>

      <div className="container relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-primary-foreground/70 font-semibold text-sm tracking-widest uppercase mb-3">
            Testimonials
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary-foreground">What Our Clients Say</h2>
          <p className="text-primary-foreground/60">
            Trusted by companies across Nigeria and internationally.
          </p>
        </div>

        {/* Slider */}
        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden rounded-2xl bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/10 p-8 md:p-12 min-h-[280px] flex items-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                initial={{ opacity: 0, x: direction * 80 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -direction * 80 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="w-full text-center"
              >
                <Quote className="w-10 h-10 text-primary-foreground/20 mx-auto mb-6" />
                <p className="text-lg md:text-xl leading-relaxed text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
                  "{testimonials[current].text}"
                </p>
                <div className="flex items-center justify-center gap-3">
                  <img
                    src={testimonials[current].flag}
                    alt="Country flag"
                    className="w-10 h-7 object-cover rounded shadow-sm"
                  />
                  <div className="text-left">
                    <div className="font-heading font-bold text-primary-foreground">
                      {testimonials[current].name}
                    </div>
                    <div className="text-sm text-primary-foreground/60">
                      {testimonials[current].role}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Nav arrows */}
          <button
            onClick={() => go(-1)}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-6 w-10 h-10 rounded-full bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center hover:bg-primary-foreground/40 text-primary-foreground transition-colors"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => go(1)}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-6 w-10 h-10 rounded-full bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center hover:bg-primary-foreground/40 text-primary-foreground transition-colors"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDirection(i > current ? 1 : -1);
                  setCurrent(i);
                }}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  i === current ? "bg-primary-foreground w-8" : "bg-primary-foreground/30 hover:bg-primary-foreground/50"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
