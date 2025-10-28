import { Lightbulb, Target, Zap } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Pioneering cutting-edge AI solutions that push boundaries",
    },
    {
      icon: Target,
      title: "Precision",
      description: "Delivering accurate, reliable results with meticulous attention to detail",
    },
    {
      icon: Zap,
      title: "Impact",
      description: "Creating transformative solutions that drive real business value",
    },
  ];

  const milestones = [
    { year: "2021", event: "Company Founded" },
    { year: "2022", event: "First Enterprise Client" },
    { year: "2023", event: "20+ Successful Projects" },
    { year: "2024", event: "Expanding Globally" },
  ];

  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            About Us
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            VisionaryAI Labs is a leading technology company specializing in artificial
            intelligence and computer vision solutions. We transform complex data into
            actionable insights, empowering businesses to make smarter, data-driven
            decisions.
          </p>
        </div>

        {/* Core Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={index}
                className="bg-card p-8 rounded-2xl shadow-soft hover:shadow-medium transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center mb-4">
                  <Icon className="text-primary-foreground" size={28} />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">
                  {value.title}
                </h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            );
          })}
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-center mb-12 text-foreground">
            Our Journey
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className="text-center animate-scale-in"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold text-lg">
                  {milestone.year}
                </div>
                <p className="text-sm text-muted-foreground">{milestone.event}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
