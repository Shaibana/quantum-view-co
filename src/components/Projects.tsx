import { ExternalLink } from "lucide-react";
import retailVideo from "@/assets/Retail_Analysis.mp4";
import constructionVideo from "@/assets/Construction_Management.mp4";
import retailSegmentVideo from "@/assets/Retail_Segment.mp4";
import candyAnalysisImg from "@/assets/candy-analysis.jpg";
import railAnalysisImg from "@/assets/rail-analysis.jpg";

const Projects = () => {
  const projects = [
    {
      title: "Retail Analytics Platform",
      description: "AI-powered customer behavior analysis and inventory optimization",
      tags: ["Computer Vision", "Retail Analytics"],
    },
    {
      title: "Smart Security System",
      description: "Real-time face recognition and threat detection for enterprises",
      tags: ["Computer Vision", "Security"],
    },
    {
      title: "Healthcare Diagnostics AI",
      description: "Medical image analysis for early disease detection",
      tags: ["Computer Vision", "Healthcare"],
    },
    {
      title: "Financial Forecasting Tool",
      description: "Predictive modeling for market trends and risk assessment",
      tags: ["Data Analytics", "Finance"],
    },
    {
      title: "Manufacturing Quality Control",
      description: "Automated defect detection using computer vision",
      tags: ["Computer Vision", "Manufacturing"],
    },
    {
      title: "Customer Sentiment Analysis",
      description: "NLP-powered insights from customer feedback and reviews",
      tags: ["Data Science", "NLP"],
    },
    {
      title: "Candy Market Share Analysis",
      description: "Comprehensive sales analysis across manufacturers, brands, and distribution channels",
      tags: ["Data Analytics", "Retail"],
    },
    {
      title: "UK Rail Traffic Analysis",
      description: "Performance tracking and revenue analysis for rail operations",
      tags: ["Data Analytics", "Transportation"],
    },
  ];

  return (
    <section id="projects" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground">
            Innovative solutions delivered across industries
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl shadow-soft hover:shadow-medium transition-all duration-300 overflow-hidden cursor-pointer animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Project media */}
              {index === 0 ? (
                <video 
                  className="h-48 w-full object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                >
                  <source src={retailSegmentVideo} type="video/mp4" />
                </video>
              ) : index === 1 ? (
                <video 
                  className="h-48 w-full object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                >
                  <source src={retailVideo} type="video/mp4" />
                </video>
              ) : index === 4 ? (
                <video 
                  className="h-48 w-full object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                >
                  <source src={constructionVideo} type="video/mp4" />
                </video>
              ) : index === 6 ? (
                <img 
                  src={candyAnalysisImg} 
                  alt="Candy Market Analysis Dashboard"
                  className="h-48 w-full object-cover"
                />
              ) : index === 7 ? (
                <img 
                  src={railAnalysisImg} 
                  alt="UK Rail Analysis Dashboard"
                  className="h-48 w-full object-cover"
                />
              ) : (
                <div className="h-48 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                  <ExternalLink className="text-primary opacity-40 group-hover:opacity-70 group-hover:scale-110 transition-all" size={48} />
                </div>
              )}
              
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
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
  );
};

export default Projects;
