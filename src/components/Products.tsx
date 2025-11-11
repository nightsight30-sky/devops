import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import three_colour_eyes from "@/assets/3_colour_eyes.jpg";
import Baleno_tank from "@/assets/Baleno tank.jpg";
import Car_Poductor from "@/assets/Car_productor.jpg";
import nine_minar from "@/assets/nine_minar.jpg";
import Car_Dumper from "@/assets/Car_Dumper.jpg";
import Damroo from "@/assets/Damroo.jpg";
import six_minnar from "@/assets/six_minnar.jpg";
import ten_minnar from "@/assets/ten_minnar.jpg";
import Nag_t_bush from "@/assets/Nag_t_bush.jpg";
import Tata_schakry from "@/assets/Tata_schakry.jpg";
import Gromut from "@/assets/Gromut.jpg";
import Gipsy from "@/assets/Gipsy.jpg";
import Ring_washer from "@/assets/Ring_washer.jpg";
import D_gurmut from "@/assets/D_gurmut.jpg";
import p1 from "@/assets/p1.jpg";
import p2 from "@/assets/p2.jpg";
import p3 from "@/assets/p3.jpg";
import p4 from "@/assets/p4.jpg";




const Products = () => {
  const [showAll, setShowAll] = useState(false);
  
  const products = [
    {
      name: "3 COLOUR EYES",
      description: "High-quality rubber for Swift car Clutch, ensuring durability and protection.",
      price: "₹6",
      image: three_colour_eyes,
    },
    {
      name: "Baleno tank",
      description: "Used in Clutch Cable",
      price: "₹11",
      image: Baleno_tank,
    },
    {
      name: "Car Productor",
      description: "Used in Clutch Cable",
      price: "₹3",
      image: Car_Poductor,
    },
    {
      name: "9 Minar",
      description: "Premium rubber covers for clutch cables, ensuring durability and protection.",
      price: "₹4",
      image: nine_minar,
    },
    {
      name: "Car Dumper",
      description: "Used for Car Clutch Cables.",
      price: "₹2.5",
      image: Car_Dumper,
    },
    {
      name: "Damroo",
      description: "High-performance rubber used for car clutch cables.",
      price: "₹2.5",
      image: Damroo,
    },
    {
      name: "6 Minnar",
      description: "Premium rubber covers for clutch cables, ensuring durability and protection.",
      price: "₹3",
      image: six_minnar,
    },
    {
      name: "10 Minnar",
      description: "Premium rubber covers for clutch cables, ensuring durability and protection.",
      price: "₹4",
      image: ten_minnar,
    },
    {
      name: "Nag t-bush",
      description: "Premium rubber used in clutch cables, ensuring durability and protection.",
      price: "₹3",
      image: Nag_t_bush,
    },
    {
      name: "Tata schakry",
      description: "Premium rubber used in clutch cables, ensuring durability and protection.",
      price: "₹3",
      image: Tata_schakry,
    },
    {
      name: "Baleno Gurmut",
      description: "Premium rubber used in Baleno clutch cables, ensuring durability and protection.",
      price: "₹10",
      image: Gromut,
    },
    {
      name: "Gipsy",
      description: "Premium rubber used in clutch cables, ensuring durability and protection.",
      price: "₹2.5",
      image: Gipsy,
    },
    {
      name: "Ring washer",
      description: "Premium rubber used in clutch cables, ensuring durability and protection.",
      price: "₹2",
      image: Ring_washer,
    },
    {
      name: "D-gurmut",
      description: "Premium rubber used in clutch cables, ensuring durability and protection.",
      price: "₹3.5",
      image: D_gurmut,
    },
    {
      name: "C Gurmut",
      description: "Premium rubber used in clutch cables, ensuring durability and protection.",
      price: "₹1.5",
      image: p1,
    },
    {
      name: "seel",
      description: "Premium rubber used in clutch cables, ensuring durability and protection.",
      price: "₹",
      image: p2,
    },
    {
      name: "Van Dest Cover",
      description: "Premium rubber used in clutch cables, ensuring durability and protection.",
      price: "₹1.5",
      image: p3,
    },
    {
      name: "1000 Seel",
      description: "Premium rubber used in clutch cables, ensuring durability and protection.",
      price: "₹1.5",
      image: p4,
    },
   



  ];

  const displayedProducts = showAll ? products : products.slice(0, 4);

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="products" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Our Products
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our comprehensive range of precision-engineered rubber components
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayedProducts.map((product, index) => (
            <Card
              key={index}
              className="group overflow-hidden transition-all duration-300 hover:shadow-[var(--shadow-elevated)] hover:-translate-y-2"
            >
              <div className="overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-xl text-primary group-hover:text-secondary transition-colors duration-300">
                  {product.name}
                </CardTitle>
                <p className="text-2xl font-bold text-secondary">{product.price}</p>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm mb-4">
                  {product.description}
                </CardDescription>
                <Button 
                  onClick={scrollToContact}
                  className="w-full"
                  variant="secondary"
                >
                  Contact for Buy
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button
            onClick={() => setShowAll(!showAll)}
            size="lg"
            variant="outline"
            className="px-8"
          >
            {showAll ? "View Less" : "View More"}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Products;
