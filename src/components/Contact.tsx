import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you for your message! We'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  const emailAddress = "dk8985127@gmail.com";

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      value: "+91 75299 12531",
      link: "tel:+917529912531",
      action: "Call Now",
    },
    {
      icon: Mail,
      title: "Email",
      value: emailAddress,
      // primary mailto (works if user has default mail app)
      link: `mailto:${emailAddress}?subject=${encodeURIComponent(
        "Website Inquiry"
      )}`,
      // fallback webmail URL (useful for desktop browser users with no default mail client)
      gmailFallback: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        emailAddress
      )}&su=${encodeURIComponent("Website Inquiry")}`,
      action: "Mail Us",
    },
    {
      icon: MapPin,
      title: "Address",
      value:
        "Plot No. 151, Gali No. 14, Devilal Colony, Gurugram, Haryana – 122006",
      link: "https://maps.app.goo.gl/SwV4Dci9a32sYvqAA?g_st=ipc",
      action: "Get Directions",
    },
  ];

  // Plain anchor styled as a button class (keeps everything simple & reliable)
  const anchorButtonClass =
    "inline-block border border-secondary text-secondary px-4 py-2 rounded-md text-sm font-medium hover:bg-secondary hover:text-white transition-all duration-200";

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Get In Touch
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have questions or need a quote? We're here to help!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-primary mb-6">
              Contact Information
            </h3>

            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="flex items-start space-x-4 p-6 rounded-lg bg-card shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-elevated)] transition-all duration-300"
              >
                <div className="flex-shrink-0">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-secondary/10">
                    <info.icon className="h-6 w-6 text-secondary" />
                  </div>
                </div>

                <div className="flex-1">
                  <h4 className="font-semibold text-primary mb-1">
                    {info.title}
                  </h4>
                  <p className="text-muted-foreground mb-3">{info.value}</p>

                  {/* If it's the email entry, show both mailto (primary) and Gmail fallback */}
                  {info.title === "Email" ? (
                    <div className="flex items-center gap-3">
                      <a
                        href={info.link}
                        className={anchorButtonClass}
                        // use noopener noreferrer only for external http links; mailto/tel doesn't need it
                      >
                        {info.action}
                      </a>

                      {/* Small fallback link for users without a mail client */}
                      <a
                        href={info.gmailFallback}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm underline text-muted-foreground hover:text-primary"
                        title="Open compose in Gmail (fallback)"
                      >
                        Open in Gmail
                      </a>
                    </div>
                  ) : (
                    // For non-email items use a single anchor button
                    <a
                      href={info.link}
                      target={info.link.startsWith("http") ? "_blank" : undefined}
                      rel={info.link.startsWith("http") ? "noopener noreferrer" : undefined}
                      className={anchorButtonClass}
                    >
                      {info.action}
                    </a>
                  )}
                </div>
              </div>
            ))}

            {/* Google Map Section (visual) */}
            <div className="mt-8 rounded-lg overflow-hidden shadow-[var(--shadow-soft)] h-64 bg-muted/50 flex items-center justify-center transition-all hover:scale-105 hover:shadow-[var(--shadow-elevated)]">
              <a
                href="https://maps.app.goo.gl/SwV4Dci9a32sYvqAA?g_st=ipc"
                target="_blank"
                rel="noopener noreferrer"
                className="text-center text-muted-foreground hover:text-primary transition-colors duration-300"
                aria-label="Open Google Maps Location"
              >
                <MapPin className="h-12 w-12 mx-auto mb-2" />
                <p className="text-lg font-semibold">View on Google Maps</p>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h3 className="text-2xl font-bold text-primary mb-6">
              Send Us a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Input
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                  className="bg-card border-border focus:border-primary transition-colors"
                />
              </div>

              <div>
                <Input
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                  className="bg-card border-border focus:border-primary transition-colors"
                />
              </div>

              <div>
                <Textarea
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  required
                  rows={6}
                  className="bg-card border-border focus:border-primary transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-secondary hover:bg-secondary/90 text-white font-semibold py-6 rounded-md shadow-[var(--shadow-glow)] hover:shadow-[0_0_40px_hsl(25_95%_53%/0.5)] transition-all duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
