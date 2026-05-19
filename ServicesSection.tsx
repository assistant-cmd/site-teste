import { Briefcase, GraduationCap, Megaphone, HeartPulse, Home, Banknote } from "lucide-react";

const services = [
  {
    icon: Briefcase,
    title: "Professional Introductions",
    description: "Connecting you with trusted professionals across the UK for your personal and business needs.",
  },
  {
    icon: GraduationCap,
    title: "University Admissions",
    description: "End-to-end support for applications, documentation and enrolment in UK universities.",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    description: "Helping entrepreneurs grow their presence with strategic digital marketing support.",
  },
  {
    icon: HeartPulse,
    title: "Private Medical & Spa",
    description: "Coordination of private medical appointments and wellness services tailored to you.",
  },
  {
    icon: Home,
    title: "Rental Properties",
    description: "Guidance through the UK rental market — from search to signed contract.",
  },
  {
    icon: Banknote,
    title: "Mortgage Brokers",
    description: "Connecting you with trusted mortgage brokers to navigate UK property financing.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-12 md:py-20">
      <div className="max-w-3xl mx-auto text-center mb-12 animate-slide-up">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Our Services</h2>
        <p className="text-lg text-muted-foreground">
          A comprehensive range of services designed to simplify your interactions with professional
          domains and streamline your experience in the UK.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <div
              key={service.title}
              className={`bg-card rounded-3xl p-8 card-hover animate-slide-up stagger-${Math.min(index + 1, 6)}`}
            >
              <div className="w-12 h-12 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center mb-5">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ServicesSection;
