import { Github, Linkedin, Code2 } from "lucide-react";

const socialLinks = [
  {
    icon: Github,
    href: "https://github.com/abhishekshukla1155",
    label: "GitHub",
    target: "_blank",
    rel: "noopener noreferrer"
  },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/abhishek345/",
    label: "LinkedIn",
    target: "_blank",
    rel: "noopener noreferrer"
  },
  {
    icon: Code2,
    href: "https://leetcode.com/u/abhishekshukla1155",
    label: "LeetCode",
    target: "_blank",
    rel: "noopener noreferrer"
  },
];

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-border mt-auto">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">

          {/* Logo & Copyright */}
          <div className="text-center md:text-left flex-1">
            <a href="#" className="inline-block text-2xl font-bold tracking-tight hover:opacity-80 transition-opacity">
              AS<span className="text-primary">.</span>
            </a>
            <p className="text-sm text-muted-foreground mt-2 font-medium">
              © {currentYear} Abhishek Shukla. Crafted with code and curiosity.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-5">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.target}
                rel={social.rel}
                aria-label={social.label}
                title={social.label}
                className="p-3 rounded-full glass border border-white/5 text-muted-foreground hover:bg-primary/20 hover:text-primary hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(32,178,166,0.3)]"
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>

        </div>
      </div>
    </footer>
  );
};
