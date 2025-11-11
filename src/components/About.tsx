import { CheckCircle2, Award, Users, Factory, Building2, Phone, Mail, MapPin } from "lucide-react";
import deepakPhoto from "@/assets/deepak.jpg"; 
import founder from "@/assets/founder.jpg";

const About = () => {
  const features = [
    {
      icon: Factory,
      title: "40+ Years Experience",
      description: "Industry expertise since the Maruti Suzuki era",
    },
    {
      icon: Award,
      title: "ISO-Level Quality",
      description: "Uncompromised quality checks at every stage",
    },
    {
      icon: Users,
      title: "Custom Manufacturing",
      description: "On-demand production for OEMs and aftermarket",
    },
    {
      icon: CheckCircle2,
      title: "Always on Top",
      description: "Known for quality that beats the competition",
    },
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            About JMD Rubber Polymers
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            JMD Rubber Polymers (Deepak Polymer) was founded by Mr. Mushafir Prasad, 
            a veteran in automotive rubber technology with over 40 years of experience. 
            He began his career at Maruti Suzuki, where he honed his expertise for 8 years, 
            before establishing his own manufacturing unit in Gurugram, Haryana.
          </p>
        </div>

        {/* Leadership Section - Placeholder for photos */}
        <div className="max-w-5xl mx-auto mb-16">
          <h3 className="text-3xl font-bold text-primary text-center mb-12">Our Leadership</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Founder */}
            <div className="bg-card p-8 rounded-lg shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-elevated)] transition-all duration-300">
              <div className="w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden shadow-lg border-4 border-primary/40">
                <img
                  src={founder} // 🔹 place founder.jpg in the public folder
                  alt="Mr. Mushafir Prasad - Founder"
                  className="w-full h-full object-cover"
                />
            </div>
              <h4 className="text-2xl font-bold text-primary text-center mb-2">Mr. Mushafir Prasad</h4>
              <p className="text-secondary text-center font-semibold mb-4">Founder</p>
              <p className="text-muted-foreground text-center leading-relaxed">
                Industry expert with 40 years of experience in automotive rubber manufacturing. 
                Began his career with Maruti Suzuki, where he worked for 8 years before establishing 
                his own factory.
              </p>
            </div>

            {/* Proprietor */}
            <div className="bg-card p-8 rounded-lg shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-elevated)] transition-all duration-300">
              <div className="w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden shadow-lg border-4 border-primary/40">
                <img
                  src={deepakPhoto}  // 🔹 Place 'D_gurmut.jpg' inside the public folder or correct the path
                  alt="Mr. Deepak Kumar - Proprietor"
                  className="w-full h-full object-cover"
                />
            </div>
              <h4 className="text-2xl font-bold text-primary text-center mb-2">Mr. Deepak Kumar</h4>
              <p className="text-secondary text-center font-semibold mb-4">Proprietor</p>
              <p className="text-muted-foreground text-center leading-relaxed">
                Leading JMD Rubber Polymers towards continued growth and excellence, 
                maintaining the legacy of quality and innovation in automotive rubber manufacturing.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-lg bg-card shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-elevated)] transition-all duration-300 hover:-translate-y-1"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/10 mb-4">
                <feature.icon className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto bg-card p-8 rounded-lg shadow-[var(--shadow-soft)] mb-12">
          <h3 className="text-2xl font-bold text-primary mb-4 text-center">
            What We Do
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            We specialize in clutch rubber parts and custom-designed rubber components 
            for multiple vehicle categories — two-wheelers, four-wheelers, and commercial vehicles. 
            Backed by quality craftsmanship, precision molds, and reliable materials, we are 
            known for our quality and remain at the top of our competitors in performance and 
            customer satisfaction.
          </p>
          <div className="text-center">
            <p className="text-lg font-semibold text-secondary mb-2">
              "Known for our quality — Always on top of the competition"
            </p>
          </div>
        </div>

        {/* Contact Info */}
        <div className="max-w-4xl mx-auto bg-primary/5 p-8 rounded-lg border-2 border-primary/20">
          <h3 className="text-2xl font-bold text-primary mb-6 text-center">Factory Address</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <MapPin className="h-6 w-6 text-secondary flex-shrink-0 mt-1" />
              <div>
                <p className="text-muted-foreground">
                  Plot No. 151, Gali No. 14, Devilal Colony,<br />
                  Gurugram, Haryana – 122006, India
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Building2 className="h-6 w-6 text-secondary flex-shrink-0 mt-1" />
              <div>
                <p className="text-sm text-muted-foreground font-semibold">GSTIN</p>
                <p className="text-muted-foreground">06KTUPK3946L1ZO</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="h-6 w-6 text-secondary flex-shrink-0 mt-1" />
              <div>
                <p className="text-muted-foreground">+91 7529912531</p>
                <p className="text-muted-foreground">+91 8521085808</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
