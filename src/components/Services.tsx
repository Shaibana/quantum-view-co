import { Button } from "@/components/ui/button";
import { Eye, BarChart3, Brain, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Services = () => {
  const navigate = useNavigate();
  
  const services = [
    {
      icon: Eye,
      title: "Computer Vision",
      description:
        "Advanced face recognition, object detection, OCR, and video analytics powered by state-of-the-art deep learning models.",
      features: ["Face Recognition", "Object Detection", "OCR Solutions", "Video Analytics"],
      link: "/computer-vision",
    },
    {
      icon: BarChart3,
      title: "Data Analytics",
      description:
        "Transform raw data into actionable insights with predictive modeling, BI dashboards, and automated intelligence systems.",
      features: [
        "Predictive Modeling",
        "BI Dashboards",
        "Insights Automation",
        "Real-time Analytics",
      ],
      link: "/data-analytics",
    },
    {
      icon: Brain,
      title: "Data Science",
      description:
        "Custom machine learning and deep learning solutions that solve complex business challenges and drive innovation.",
      features: [
        "Machine Learning",
        "Deep Learning",
        "AI Model Development",
        "Neural Networks",
      ],
      link: "/data-science",
    },
  ];

  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive AI-powered solutions tailored to your business needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-card rounded-2xl shadow-soft hover:shadow-strong transition-all duration-300 overflow-hidden animate-fade-in"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="text-primary-foreground" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-center text-sm text-muted-foreground"
                      >
                        <div className="w-1.5 h-1.5 bg-accent rounded-full mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant="outline"
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all"
                    onClick={() => navigate(service.link)}
                  >
                    Learn More
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
