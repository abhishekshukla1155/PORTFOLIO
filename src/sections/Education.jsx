import { motion } from "framer-motion";
import { GraduationCap, School, MapPin, Award, Sparkles } from "lucide-react";

const educationData = [
  {
    institution: "Lovely Professional University",
    degree: "Bachelor of Technology (Computer Science and Engineering)",
    info: "CGPA: 6.14",
    location: "Punjab, India",
    duration: "Aug 2022 – Present",
    icon: GraduationCap,
  },
  {
    institution: "B.K.D. Aldrich Public School",
    degree: "Intermediate (12th)",
    info: "Percentage: 72%",
    location: "Orai, Uttar Pradesh",
    duration: "June 2021 – April 2022",
    icon: School,
  },
  {
    institution: "B.K.D. Aldrich Public School",
    degree: "Matriculation (10th)",
    info: "Percentage: 70.3%",
    location: "Orai, Uttar Pradesh",
    duration: "June 2019 – April 2020",
    icon: School,
  }
];

export const Education = () => {
  return (
    <section id="education" className="py-32 relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />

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
                    Education
                </motion.div>
                <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-4xl md:text-5xl font-bold mb-6 text-foreground"
                >
                    My academic journey and <span className="font-serif italic font-normal text-primary glow-text">foundation.</span>
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-muted-foreground text-lg"
                >
                    A timeline of my formal learning and qualifications.
                </motion.p>
            </div>

            {/* Timeline Layout */}
            <div className="max-w-4xl mx-auto relative">
                {/* Vertical Line */}
                <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/50 via-primary/20 to-transparent transform md:-translate-x-1/2" />

                <div className="space-y-16">
                    {educationData.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className={`relative flex flex-col md:flex-row items-start md:items-center ${
                                index % 2 === 0 ? "md:flex-row-reverse" : ""
                            }`}
                        >
                            {/* Dot */}
                            <div className="absolute left-4 md:left-1/2 w-5 h-5 bg-primary rounded-full border-4 border-background transform -translate-x-1/2 z-20 shadow-[0_0_20px_rgba(32,178,166,0.6)]" />

                            {/* Card Container */}
                            <div className={`w-full md:w-1/2 ${index % 2 === 0 ? "md:pl-16" : "md:pr-16"} pl-12`}>
                                <div className="group relative glass p-8 rounded-[2.5rem] border border-primary/10 hover:border-primary/40 transition-all duration-500 hover:shadow-[0_0_40px_rgba(32,178,166,0.15)] hover:-translate-y-2 overflow-hidden">
                                     {/* Glow backdrop */}
                                     <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                                    
                                    <div className="flex items-start justify-between mb-6">
                                        <div className="p-4 bg-primary/10 rounded-2xl group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                                            <item.icon className="w-7 h-7 text-primary" />
                                        </div>
                                        <span className="text-xs font-mono text-muted-foreground bg-surface/50 px-4 py-1.5 rounded-full border border-border/50">
                                            {item.duration}
                                        </span>
                                    </div>

                                    <h3 className="text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                                        {item.institution}
                                    </h3>
                                    <p className="text-primary font-semibold mb-6 text-lg">
                                        {item.degree}
                                    </p>

                                    <div className="space-y-4 pt-6 border-t border-border/30">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-yellow-500/10 flex items-center justify-center">
                                                <Award className="w-4 h-4 text-yellow-500" />
                                            </div>
                                            <span className="font-bold text-foreground tracking-wide">{item.info}</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-muted-foreground">
                                            <div className="w-8 h-8 rounded-lg bg-surface/50 flex items-center justify-center">
                                                <MapPin className="w-4 h-4" />
                                            </div>
                                            <span className="text-sm">{item.location}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    </section>
  );
};
