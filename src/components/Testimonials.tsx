import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Adebayo Ogunlade",
    role: "Fleet Manager, Lagos",
    flag: "🇳🇬",
    text: "Bestarcon delivered top-quality vehicles for our fleet at very competitive prices. Their professionalism and reliability made the entire process seamless. Highly recommended!",
  },
  {
    name: "Oghenetega Ufuoma",
    role: "Operations Director, Warri",
    flag: "🇳🇬",
    text: "We have been sourcing heavy duty spare parts from Bestarcon for over 3 years now. Their parts are genuine, and delivery is always on time. A trusted partner indeed.",
  },
  {
    name: "Abdulkarim Suleiman",
    role: "Project Coordinator, Abuja",
    flag: "🇳🇬",
    text: "The manpower supply from Bestarcon has been instrumental to our construction projects. Skilled, dedicated workers delivered on schedule every single time.",
  },
  {
    name: "Michael Thompson",
    role: "Procurement Officer, Houston",
    flag: "🇺🇸",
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
    <section className="py-20 md:py-28 bg-muted/50">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-3">
            Testimonials
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Clients Say</h2>
          <p className="text-muted-foreground">
            Trusted by companies across Nigeria and internationally.
          </p>
        </div>

        {/* Slider */}
        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden rounded-2xl bg-card card-shadow p-8 md:p-12 min-h-[280px] flex items-center">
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
                <Quote className="w-10 h-10 text-primary/20 mx-auto mb-6" />
                <p className="text-lg md:text-xl leading-relaxed text-foreground/80 mb-8 max-w-2xl mx-auto">
                  "{testimonials[current].text}"
                </p>
                <div className="flex items-center justify-center gap-3">
                  <span className="text-4xl">{testimonials[current].flag}</span>
                  <div className="text-left">
                    <div className="font-heading font-bold text-foreground">
                      {testimonials[current].name}
                    </div>
                    <div className="text-sm text-muted-foreground">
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
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-6 w-10 h-10 rounded-full bg-card card-shadow flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => go(1)}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-6 w-10 h-10 rounded-full bg-card card-shadow flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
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
                  i === current ? "bg-primary w-8" : "bg-border hover:bg-primary/40"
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
