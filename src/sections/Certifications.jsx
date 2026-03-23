import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, ChevronLeft, ChevronRight, Sparkles, CheckCircle2, ExternalLink } from "lucide-react";
import cert1 from "../assets/Gaincertificates/CODE-A-HUNT.pdf";
import cert2 from "../assets/Gaincertificates/COURSERA-FINAL.pdf";
import cert3 from "../assets/Gaincertificates/FREE-CODE-CAMP.pdf";
import cert4 from "../assets/Gaincertificates/HACKERTON.pdf";
import cert5 from "../assets/Gaincertificates/MIND-LUSTER.pdf";

const certifications = [
    {
        title: "Code-A-Hunt Programming Challenge",
        issuer: "CipherSchools",
        date: "February 2025",
        category: "Competition",
        skills: ["Java", "Problem Solving", "Logic"],
        link: cert1,
    },
    {
        title: "Supervised Machine Learning: Regression and Classification",
        issuer: "Coursera",
        date: "February 2025",
        category: "AI",
        skills: ["Python", "Machine Learning", "Scikit-learn"],
        link: cert2,
    },
    {
        title: "Legacy Responsive Web Design",
        issuer: "freeCodeCamp",
        date: "February 2025",
        category: "Web",
        skills: ["HTML5", "CSS3", "Responsive Design"],
        link: cert3,
    },
    {
        title: "Hackathon Participant & Innovator",
        issuer: "LPU",
        date: "September 30, 2024",
        category: "Achievement",
        skills: ["Innovation", "Collaboration", "Product Development"],
        link: cert4,
    },
    {
        title: "Technical Skill Certification",
        issuer: "Mind Luster",
        date: "February 2025",
        category: "Technical",
        skills: ["Software Development", "Best Practices"],
        link: cert5,
    },
];

const filters = ["All", "AI", "Competition", "Web", "Achievement", "Technical"];

export const Certifications = () => {
    const [activeFilter, setActiveFilter] = useState("All");
    const [currentIndex, setCurrentIndex] = useState(0);

    const filteredCerts = certifications.filter(
        (cert) => activeFilter === "All" || cert.category === activeFilter
    );

    const handleFilterChange = (filter) => {
        setActiveFilter(filter);
        setCurrentIndex(0);
    };

    const next = () => {
        if (currentIndex < filteredCerts.length - 1) {
            setCurrentIndex((prev) => prev + 1);
        }
    };

    const prev = () => {
        if (currentIndex > 0) {
            setCurrentIndex((prev) => prev - 1);
        }
    };

    return (
        <section id="certifications" className="py-32 relative overflow-hidden">
            {/* Background Particles & Glow */}
            <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none" />
            <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />

            {/* Floating particles (CSS animated) */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
                {[...Array(15)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute rounded-full bg-primary"
                        style={{
                            width: Math.random() * 4 + 2 + "px",
                            height: Math.random() * 4 + 2 + "px",
                            top: Math.random() * 100 + "%",
                            left: Math.random() * 100 + "%",
                            animation: `float-particle ${Math.random() * 10 + 10}s linear infinite`,
                        }}
                    />
                ))}
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 text-primary text-sm font-medium tracking-wider uppercase mb-6 shadow-[0_0_20px_rgba(32,178,166,0.15)]"
                    >
                        <Sparkles className="w-4 h-4" />
                        Certifications & Achievements
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold mb-6 text-foreground"
                    >
                        Continuous learning through{" "}
                        <span className="font-serif italic font-normal text-primary glow-text">
                            modern technologies.
                        </span>
                    </motion.h2>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="flex items-center justify-center gap-3 text-muted-foreground"
                    >
                        <Award className="w-5 h-5 text-yellow-500 animate-pulse" />
                        <span className="font-medium text-lg">{certifications.length}+ Certifications Earned</span>
                    </motion.div>
                </div>

                {/* Filters */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-wrap justify-center gap-3 mb-16"
                >
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            onClick={() => handleFilterChange(filter)}
                            className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${activeFilter === filter
                                ? "bg-primary text-primary-foreground shadow-[0_0_20px_rgba(32,178,166,0.4)] scale-105"
                                : "glass text-muted-foreground hover:text-foreground hover:bg-surface/80 hover:scale-105"
                                }`}
                        >
                            {filter}
                        </button>
                    ))}
                </motion.div>

                {/* Slider Section */}
                <div className="relative max-w-5xl mx-auto">
                    {/* Progress Indicator */}
                    {filteredCerts.length > 0 && (
                        <div className="absolute -top-8 right-4 flex items-center gap-3 text-sm font-medium text-muted-foreground">
                            <span>{Math.min(currentIndex + 1, filteredCerts.length)}</span>
                            <div className="w-16 h-1.5 bg-border rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full bg-primary"
                                    initial={false}
                                    animate={{ width: `${((currentIndex + 1) / filteredCerts.length) * 100}%` }}
                                    transition={{ duration: 0.3 }}
                                />
                            </div>
                            <span>{filteredCerts.length}</span>
                        </div>
                    )}

                    <div className="w-full px-2 py-4">
                        <AnimatePresence mode="wait">
                            {filteredCerts.length > 0 ? (
                                <motion.div
                                    key={currentIndex + activeFilter}
                                    initial={{ opacity: 0, x: 40, scale: 0.98 }}
                                    animate={{ opacity: 1, x: 0, scale: 1 }}
                                    exit={{ opacity: 0, x: -40, scale: 0.98 }}
                                    transition={{ duration: 0.4, type: "spring", bounce: 0.2 }}
                                    className="w-full"
                                >
                                    {/* Single Card Display */}
                                    <div className="group relative glass p-8 md:p-12 rounded-[2.5rem] border border-primary/20 hover:border-primary/50 transition-all duration-500 shadow-xl hover:shadow-[0_0_50px_rgba(32,178,166,0.2)] hover:-translate-y-2">
                                        {/* Glow backdrop */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[2.5rem] pointer-events-none" />

                                        <div className="relative z-10 flex flex-col md:flex-row items-start justify-between gap-8">
                                            <div className="flex-1 space-y-6">
                                                <div className="flex items-center gap-3">
                                                    <span className="px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 rounded-full border border-primary/20">
                                                        {filteredCerts[currentIndex].category}
                                                    </span>
                                                    <span className="text-sm font-medium text-muted-foreground flex items-center gap-1.5 bg-green-500/10 text-green-400 px-3 py-1 rounded-full border border-green-500/20">
                                                        <CheckCircle2 className="w-4 h-4" /> Verified
                                                    </span>
                                                </div>

                                                <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight group-hover:text-primary transition-colors duration-300">
                                                    {filteredCerts[currentIndex].title}
                                                </h3>

                                                <div className="flex items-center gap-4 text-muted-foreground text-sm md:text-base">
                                                    <div className="flex items-center gap-2">
                                                        <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                                        <span className="font-semibold text-foreground tracking-wide">{filteredCerts[currentIndex].issuer}</span>
                                                    </div>
                                                    <span>•</span>
                                                    <span className="font-mono">{filteredCerts[currentIndex].date}</span>
                                                </div>

                                                <div className="flex flex-wrap gap-2 pt-2">
                                                    {filteredCerts[currentIndex].skills.map((skill, i) => (
                                                        <span
                                                            key={i}
                                                            className="px-4 py-2 text-sm rounded-xl glass border border-white/10 text-muted-foreground group-hover:border-primary/30 group-hover:text-foreground transition-all duration-300 hover:scale-105 cursor-default"
                                                        >
                                                            {skill}
                                                        </span>
                                                    ))}
                                                </div>

                                                <div className="pt-6">
                                                    <a
                                                        href={filteredCerts[currentIndex].link}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center gap-2 px-6 py-3 bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground rounded-xl text-sm font-semibold transition-all duration-300 shadow-[0_0_15px_rgba(32,178,166,0.15)] hover:shadow-[0_0_20px_rgba(32,178,166,0.4)] hover:-translate-y-1"
                                                    >
                                                        View Certificate <ExternalLink className="w-4 h-4" />
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="w-full text-center py-20 text-muted-foreground"
                                >
                                    <p className="text-xl">No certifications found for this category.</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Navigation */}
                    {filteredCerts.length > 1 && (
                        <div className="flex items-center justify-center gap-6 mt-12 mb-8">
                            <button
                                onClick={prev}
                                disabled={currentIndex === 0}
                                className={`p-4 rounded-full transition-all duration-300 ${currentIndex === 0
                                    ? "glass opacity-50 cursor-not-allowed"
                                    : "glass hover:bg-primary hover:text-primary-foreground hover:-translate-x-1 hover:shadow-[0_0_20px_rgba(32,178,166,0.5)]"
                                    }`}
                            >
                                <ChevronLeft className="w-6 h-6" />
                            </button>

                            <div className="flex gap-3 mx-4">
                                {filteredCerts.map((_, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setCurrentIndex(idx)}
                                        className={`h-2.5 rounded-full transition-all duration-500 ${idx === currentIndex ? "w-10 bg-primary shadow-[0_0_10px_rgba(32,178,166,0.8)]" : "w-2.5 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                                            }`}
                                    />
                                ))}
                            </div>

                            <button
                                onClick={next}
                                disabled={currentIndex === filteredCerts.length - 1}
                                className={`p-4 rounded-full transition-all duration-300 ${currentIndex === filteredCerts.length - 1
                                    ? "glass opacity-50 cursor-not-allowed"
                                    : "glass hover:bg-primary hover:text-primary-foreground hover:translate-x-1 hover:shadow-[0_0_20px_rgba(32,178,166,0.5)]"
                                    }`}
                            >
                                <ChevronRight className="w-6 h-6" />
                            </button>
                        </div>
                    )}
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
        @keyframes float-particle {
          0% { transform: translateY(0) translateX(0) scale(1); opacity: 0; }
          20% { opacity: 0.6; transform: scale(1.2); }
          80% { opacity: 0.6; transform: scale(0.8); }
          100% { transform: translateY(-100vh) translateX(50px) scale(1); opacity: 0; }
        }
      `}} />
        </section>
    );
};
