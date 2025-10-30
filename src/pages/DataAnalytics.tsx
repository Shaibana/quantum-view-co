import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ExternalLink } from "lucide-react";
import candyAnalysisImg from "@/assets/candy-analysis.jpg";
import railAnalysisImg from "@/assets/rail-analysis.jpg";

const DataAnalytics = () => {
  const navigate = useNavigate();

  const projects = [
    {
      title: "Financial Forecasting Tool",
      description: "Predictive modeling for market trends and risk assessment",
      tags: ["Data Analytics", "Finance"],
    },
    {
      title: "Candy Market Share Analysis",
      description: "Comprehensive sales analysis across manufacturers, brands, and distribution channels",
      tags: ["Data Analytics", "Retail"],
      image: candyAnalysisImg,
    },
    {
      title: "UK Rail Traffic Analysis",
      description: "Performance tracking and revenue analysis for rail operations",
      tags: ["Data Analytics", "Transportation"],
      image: railAnalysisImg,
    },
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="py-24 bg-gradient-to-b from-background to-secondary/30">
          <div className="container mx-auto px-6">
            <Button
              variant="ghost"
              onClick={() => navigate("/")}
              className="mb-8 group"
            >
              <ArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" size={20} />
              Back to Home
            </Button>

            <div className="max-w-4xl mx-auto text-center mb-16 animate-fade-in">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-foreground">
                Data Analytics
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Transform raw data into actionable insights with predictive modeling, BI dashboards, and automated intelligence systems. Make data-driven decisions with confidence.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {projects.map((project, index) => (
                <div
                  key={index}
                  className="group bg-card rounded-2xl shadow-soft hover:shadow-strong transition-all duration-300 overflow-hidden cursor-pointer animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {project.image ? (
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="h-64 w-full object-cover"
                    />
                  ) : (
                    <div className="h-64 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                      <ExternalLink className="text-primary opacity-40 group-hover:opacity-70 group-hover:scale-110 transition-all" size={48} />
                    </div>
                  )}
                  
                  <div className="p-6">
                    <h3 className="text-2xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default DataAnalytics;
