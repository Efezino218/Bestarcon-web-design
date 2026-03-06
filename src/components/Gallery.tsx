import { motion } from "framer-motion";
import mercedesBenz from "@/assets/gallery/mercedes-benz.jpg";
import toyotaLandcruiser from "@/assets/gallery/toyota-landcruiser.jpg";
import caterpillarTractor from "@/assets/gallery/caterpillar-tractor.jpg";
import engineParts from "@/assets/gallery/engine-parts.jpg";
import bmwX5 from "@/assets/gallery/bmw-x5.jpg";
import excavator from "@/assets/gallery/excavator.jpg";
import manpowerTeam from "@/assets/gallery/manpower-team.jpg";
import lexusRx from "@/assets/gallery/lexus-rx.jpg";
import heavyDutyParts from "@/assets/gallery/heavy-duty-parts.jpg";
import fordRanger from "@/assets/gallery/ford-ranger.jpg";

const galleryItems = [
  { image: mercedesBenz, label: "Mercedes Benz", category: "Vehicles" },
  { image: caterpillarTractor, label: "CAT Bulldozer", category: "Heavy Duty" },
  { image: engineParts, label: "Engine Components", category: "Spare Parts" },
  { image: bmwX5, label: "BMW X5", category: "Vehicles" },
  { image: excavator, label: "Excavator Crane", category: "Heavy Duty" },
  { image: toyotaLandcruiser, label: "Toyota Land Cruiser", category: "Vehicles" },
  { image: manpowerTeam, label: "Project Team", category: "Manpower" },
  { image: lexusRx, label: "Lexus RX", category: "Vehicles" },
  { image: heavyDutyParts, label: "Heavy Duty Tyres", category: "Spare Parts" },
  { image: fordRanger, label: "Ford Ranger", category: "Vehicles" },
];

const Gallery = () => {
  return (
    <section className="py-20 md:py-28">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-3">Our Portfolio</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Gallery</h2>
          <p className="text-muted-foreground">
            A showcase of our vehicles, equipment, spare parts, and workforce across Nigeria.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.4 }}
              className={`group relative overflow-hidden rounded-2xl ${
                i === 0 || i === 4 ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <div className="aspect-square w-full h-full">
                <img
                  src={item.image}
                  alt={item.label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <span className="text-xs font-medium text-primary-foreground/70 uppercase tracking-wider">
                  {item.category}
                </span>
                <span className="text-primary-foreground font-heading font-bold text-lg">
                  {item.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
