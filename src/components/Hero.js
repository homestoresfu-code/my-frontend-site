import { Button } from "../components/ui/button";
import heroImage from "../assets/hero-spices.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60"></div>
      </div>
      
      {/* Content */}
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Premium <span className="bg-gradient-primary bg-clip-text text-transparent">Quality</span> Spices & Oils
          </h1>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Discover the finest collection of pure oils, turmeric powder, coriander powder, and chili powder. 
            Sourced directly from trusted farmers for authentic taste and quality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="hero" size="lg" className="text-lg px-8 py-6">
              Shop Now
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6">
              View Products
            </Button>
          </div>
        </div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;