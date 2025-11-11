import { Button } from "@/components/ui/button";
import { ArrowDown, Award, Factory, Shield } from "lucide-react";
import heroBackground from "@/assets/hero-background.jpg";

const Hero = () => {
  const scrollToProducts = () => {
    const element = document.getElementById("products");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const features = [
    { icon: Award, text: "Government Certified" },
    { icon: Factory, text: "40+ Years Experience" },
    { icon: Shield, text: "Quality Assured" },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-orange-50"
      style={{
        backgroundImage: `url(${heroBackground})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Animated floating elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary/5 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-32 h-32 bg-secondary/5 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-32 left-1/4 w-24 h-24 bg-primary/5 rounded-full blur-xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 right-1/3 w-28 h-28 bg-secondary/5 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 z-10">
        <div className="max-w-5xl mx-auto pt-20 sm:pt-0">
          {/* Main content with staggered animations */}
          <div className="text-center animate-fade-in-up">
            <h1 className="text-3xl sm:text-4xl md:text-5xl text-foreground mb-4 sm:mb-6 max-w-3xl mx-auto font-bold leading-tight px-2">
              Trusted Manufacturer of Vehicle Rubber Components
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed px-4">
              Precision-engineered rubber solutions for automotive excellence. 
              Delivering quality, reliability, and innovation since day one.
            </p>

            {/* Feature badges */}
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 mb-8 sm:mb-10 px-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-3 sm:px-4 py-2 rounded-lg border border-primary/20 hover:bg-white hover:scale-105 transition-all duration-300 cursor-pointer group shadow-md"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <feature.icon className="h-4 w-4 sm:h-5 sm:w-5 text-secondary group-hover:rotate-12 transition-transform duration-300" />
                  <span className="text-sm sm:text-base text-primary font-medium">{feature.text}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4 mb-16 sm:mb-0">
              <Button
                onClick={scrollToProducts}
                size="lg"
                className="w-full sm:w-auto group bg-secondary hover:bg-secondary/90 text-white font-semibold px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg shadow-[0_0_30px_hsl(25_95%_53%/0.4)] hover:shadow-[0_0_50px_hsl(25_95%_53%/0.6)] transition-all duration-300 hover:scale-105 border-2 border-secondary/50"
              >
                <span className="mr-2">Explore Products</span>
                <ArrowDown className="h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-y-1 transition-transform duration-300" />
              </Button>
              
              <Button
  asChild
  size="lg"
  variant="outline"
  className="w-full sm:w-auto group bg-white border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white font-semibold px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg transition-all duration-300 hover:scale-105 shadow-lg"
>
  <a
    href="https://wa.me/7529912531"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat on WhatsApp"
  >
    Inquire
    <ArrowDown className="ml-2 h-4 w-4 sm:h-5 sm:w-5 rotate-[-45deg] group-hover:translate-x-1 group-hover:translate-y-1 transition-transform duration-300" />
  </a>
</Button>

            </div>
          </div>
        </div>
      </div>

      {/* Floating marquee text */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden bg-secondary/90 py-2 sm:py-3">
        <div className="animate-marquee whitespace-nowrap inline-block">
          <span className="text-white font-semibold text-sm sm:text-base md:text-lg inline-block">
            ✨ Price is negotiable • Doorstep delivery • Known for our quality • Always on top of the competition ✨  Price is negotiable • Doorstep delivery • Known for our quality • Always on top of the competition ✨ Price is negotiable • Doorstep delivery • Known for our quality • Always on top of the competition  ✨  Price is negotiable • Doorstep delivery • Known for our quality • Always on top of the competition  ✨  Price is negotiable • Doorstep delivery • Known for our quality • Always on top of the competition  ✨  Price is negotiable • Doorstep delivery • Known for our quality • Always on top of the competition
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
