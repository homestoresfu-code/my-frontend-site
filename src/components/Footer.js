import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-spice-earth text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-spice-warm to-spice-golden rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">H</span>
              </div>
              <span className="text-2xl font-bold">HOME-STORE</span>
            </div>
            <p className="text-white/80 max-w-sm">
              Your trusted source for pure, natural spices and oils. Bringing authentic flavors to your kitchen since years.
            </p>
            <div className="flex space-x-4">
              <Facebook className="w-5 h-5 text-white/80 hover:text-white cursor-pointer transition-colors" />
              <Instagram className="w-5 h-5 text-white/80 hover:text-white cursor-pointer transition-colors" />
              <Twitter className="w-5 h-5 text-white/80 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#home" className="text-white/80 hover:text-white transition-colors">Home</a></li>
              <li><a href="#products" className="text-white/80 hover:text-white transition-colors">Products</a></li>
              <li><a href="#about" className="text-white/80 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#contact" className="text-white/80 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Products */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Our Products</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-white/80 hover:text-white transition-colors">Pure Mustard Oil</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition-colors">Coriander Powder</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition-colors">Turmeric Powder</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition-colors">Red Chili Powder</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-spice-golden" />
                <span className="text-white/80">info@home-store.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-spice-golden" />
                <span className="text-white/80">+91 98765 43210</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-spice-golden mt-1" />
                <span className="text-white/80">
                  123 Spice Market Street<br />
                  India, Bihar - 843300
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-12 pt-8 text-center">
          <p className="text-white/60">
            © 2024 HOME-STORE. All rights reserved. | Privacy Policy | Terms of Service
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;