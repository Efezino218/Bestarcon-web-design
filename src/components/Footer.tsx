import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background/80">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg hero-gradient flex items-center justify-center font-heading font-bold text-primary-foreground text-lg">B</div>
              <span className="font-heading font-bold text-xl text-background">Bestarcon</span>
            </div>
            <p className="text-sm leading-relaxed opacity-70">
              Bestarcon Integrated Services is a registered limited liability company (RC No 1840209) delivering excellence in Engineering, Automotive Services, and Manpower Supply.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-background mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2.5">
              {[
                { name: "Home", path: "/" },
                { name: "About Us", path: "/about" },
                { name: "Services", path: "/services" },
                { name: "Contact Us", path: "/contact" },
              ].map((link) => (
                <Link key={link.path} to={link.path} className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-heading font-semibold text-background mb-4">Categories</h4>
            <div className="flex flex-col gap-2.5">
              {[
                { name: "Luxury Vehicles", path: "/categories/vehicles" },
                { name: "Spare Parts", path: "/categories/spare-parts" },
                { name: "Manpower Supply", path: "/categories/manpower" },
              ].map((link) => (
                <Link key={link.path} to={link.path} className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-background mb-4">Contact Us</h4>
            <div className="flex flex-col gap-3">
              <a href="tel:08036135713" className="flex items-center gap-2 text-sm opacity-70 hover:opacity-100 transition-opacity">
                <Phone className="w-4 h-4 shrink-0" /> 08036135713
              </a>
              <a href="mailto:admin@bestarcon.com" className="flex items-center gap-2 text-sm opacity-70 hover:opacity-100 transition-opacity">
                <Mail className="w-4 h-4 shrink-0" /> admin@bestarcon.com
              </a>
              <div className="flex items-start gap-2 text-sm opacity-70">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" /> Nigeria
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-background/10">
        <div className="container py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm opacity-60">
          <p>© {new Date().getFullYear()} Bestarcon Integrated Services. All rights reserved.</p>
          <p>www.bestarcon.com</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
