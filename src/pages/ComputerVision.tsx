import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ExternalLink } from "lucide-react";
import retailVideo from "@/assets/Retail_Analysis.mp4";
import constructionVideo from "@/assets/Construction_Management.mp4";
import retailSegmentVideo from "@/assets/Retail_Segment.mp4";

const ComputerVision = () => {
  const navigate = useNavigate();

  const projects = [
    {
      title: "Retail Analytics Platform",
      description: "AI-powered customer behavior analysis and inventory optimization",
      tags: ["Computer Vision", "Retail Analytics"],
      video: retailSegmentVideo,
    },
    {
      title: "Smart Security System",
      description: "Real-time face recognition and threat detection for enterprises",
      tags: ["Computer Vision", "Security"],
      video: retailVideo,
    },
    {
      title: "Healthcare Diagnostics AI",
      description: "Medical image analysis for early disease detection",
      tags: ["Computer Vision", "Healthcare"],
    },
    {
      title: "Manufacturing Quality Control",
      description: "Automated defect detection using computer vision",
      tags: ["Computer Vision", "Manufacturing"],
      video: constructionVideo,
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
                Computer Vision
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Advanced face recognition, object detection, OCR, and video analytics powered by state-of-the-art deep learning models. Transform visual data into actionable insights.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {projects.map((project, index) => (
                <div
                  key={index}
                  className="group bg-card rounded-2xl shadow-soft hover:shadow-strong transition-all duration-300 overflow-hidden cursor-pointer animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {project.video ? (
                    <video 
                      className="h-64 w-full object-cover"
                      autoPlay
                      loop
                      muted
                      playsInline
                    >
                      <source src={project.video} type="video/mp4" />
                    </video>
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

export default ComputerVision;
