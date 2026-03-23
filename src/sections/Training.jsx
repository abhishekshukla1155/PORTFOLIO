import { motion } from "framer-motion";
import { Award, ExternalLink, Sparkles, Calendar, BookOpen } from "lucide-react";
import trainingPDF from "../assets/certificates/training.pdf";
import trainingPhoto from "../assets/certificates/trainingPhoto.png";

export const Training = () => {
  const handleViewCertificate = () => {
    window.open(trainingPDF, "_blank");
  };

  return (
    <section id="training" className="py-32 relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 text-primary text-sm font-medium tracking-wider uppercase mb-6 shadow-[0_0_20px_rgba(32,178,166,0.15)]"
          >
            <Sparkles className="w-4 h-4" />
            Training & Practical Learning
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6 text-foreground"
          >
            Hands-on learning and practical <span className="font-serif italic font-normal text-primary glow-text">training experiences.</span>
          </motion.h2>
          <motion.p
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
             className="text-muted-foreground text-lg"
          >
            Professional training programs completed to sharpen technical expertise.
          </motion.p>
        </div>

        {/* Certificate Card */}
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative glass p-6 md:p-10 rounded-[3rem] border border-primary/20 hover:border-primary/50 transition-all duration-500 shadow-2xl hover:shadow-[0_0_60px_rgba(32,178,166,0.2)] hover:-translate-y-2 overflow-hidden flex flex-col lg:flex-row items-center gap-10 lg:gap-16"
          >
            {/* Glow backdrop */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            {/* Certificate Preview */}
            <div className="relative w-full lg:w-1/2 aspect-[4/3] rounded-[2rem] overflow-hidden glass border border-white/10 group-hover:scale-[1.03] transition-all duration-700 shadow-lg group-hover:shadow-2xl">
                <img 
                    src={trainingPhoto} 
                    alt="Java with OOPs Certificate" 
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-500" />
                
                {/* Floating Badge on Image */}
                <div className="absolute top-4 right-4 glass px-4 py-2 rounded-xl border border-primary/30 flex items-center gap-2">
                    <Award className="w-5 h-5 text-primary" />
                    <span className="text-xs font-bold text-white uppercase tracking-tighter">Verified</span>
                </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 text-center lg:text-left space-y-8 relative z-10 w-full">
              <div className="space-y-4">
                <div className="flex items-center justify-center lg:justify-start gap-3">
                   <div className="p-2 bg-primary/10 rounded-lg">
                      <BookOpen className="w-5 h-5 text-primary" />
                   </div>
                   <span className="text-primary font-bold uppercase tracking-widest text-sm">CipherSchools Training</span>
                </div>
                
                <h3 className="text-3xl md:text-4xl font-extrabold text-foreground leading-tight group-hover:text-primary transition-colors duration-300">
                  Java with OOPs – Programming Language
                </h3>
                
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 text-muted-foreground pt-2">
                   <div className="flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-primary/60" />
                      <span className="font-medium">Completion: July 2025</span>
                   </div>
                   <div className="flex items-center gap-2">
                      <Award className="w-5 h-5 text-yellow-500/80" />
                      <span className="font-medium">Grade: Professional</span>
                   </div>
                </div>
              </div>

              <div className="p-6 bg-surface/40 rounded-3xl border border-white/5 backdrop-blur-sm group-hover:border-primary/20 transition-colors duration-500">
                <p className="text-muted-foreground text-base md:text-lg leading-relaxed italic">
                  "Specialized training focused on mastering Java core concepts, Object-Oriented Principles, and robust software architecture."
                </p>
              </div>

              <div className="pt-4 flex justify-center lg:justify-start">
                <button
                  onClick={handleViewCertificate}
                  className="group/btn relative px-10 py-5 bg-primary/90 hover:bg-primary text-primary-foreground rounded-2xl font-bold text-lg transition-all duration-300 shadow-[0_0_25px_rgba(32,178,166,0.3)] hover:shadow-[0_0_40px_rgba(32,178,166,0.6)] hover:-translate-y-1 active:scale-95 overflow-hidden flex items-center gap-3 cursor-pointer"
                >
                  <span className="relative z-10">View Full Certificate</span>
                  <ExternalLink className="w-6 h-6 relative z-10 group-hover/btn:translate-x-1 transition-transform" />
                  
                  {/* Button shine effect */}
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
