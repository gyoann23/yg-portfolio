import { useState } from "react";
import { Github, Linkedin, Mail, ExternalLink, Code2, Palette, Globe, Terminal, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  const navLinks = [
    { label: "Accueil", id: "hero" },
    { label: "À propos", id: "about" },
    { label: "Compétences", id: "skills" },
    { label: "Projets", id: "projects" },
    { label: "FAQ", id: "faq" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-border/30">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <span className="text-xl font-bold font-display gradient-text">
          YG.
        </span>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button key={link.id} onClick={() => scrollTo(link.id)} className="nav-link">
              {link.label}
            </button>
          ))}
        </div>
        
        <div className="hidden md:flex items-center gap-3">
          <a href="https://github.com/gyoann23" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
            <Github className="w-5 h-5" />
          </a>
        </div>

        {/* Mobile Menu Burger */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" className="text-foreground">
              <Menu className="w-6 h-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-72 bg-card border-border">
            <SheetTitle className="gradient-text font-display text-xl mb-8">Menu</SheetTitle>
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="text-left py-3 px-4 rounded-lg text-foreground hover:bg-primary/10 hover:text-primary transition-all duration-300 font-medium"
                >
                  {link.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-4 mt-8 pt-8 border-t border-border">
              <a href="https://github.com/gyoann23" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Github className="w-6 h-6" />
              </a>
              <a href="guibe.yoann@yahoo.com" className="text-muted-foreground hover:text-primary transition-colors">
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
};

const HeroSection = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse-glow animation-delay-200" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="opacity-0 animate-fade-up">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-6">
              Développeur Web Full-Stack
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold font-display mb-6 opacity-0 animate-fade-up animation-delay-200">
            Bonjour, je suis{" "}
            <span className="gradient-text">Yoann G.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto opacity-0 animate-fade-up animation-delay-400">
            Je crée des expériences web modernes et performantes avec passion et créativité.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fade-up animation-delay-600">
            <Button variant="hero" size="xl" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
              Voir mes projets
              <ExternalLink className="w-5 h-5" />
            </Button>
            <Button variant="heroOutline" size="xl" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              Me contacter
              <Mail className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
      
      {/* Floating shapes */}
      <div className="absolute bottom-20 left-10 w-20 h-20 border-2 border-primary/20 rounded-lg rotate-12 animate-float" />
      <div className="absolute top-40 right-20 w-16 h-16 border-2 border-accent/20 rounded-full animate-float animation-delay-200" />
    </section>
  );
};

const AboutSection = () => {
  return (
    <section id="about" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
              À <span className="gradient-text">propos</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Passionné par le développement web depuis plusieurs années
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="glass-card rounded-2xl p-8 hover-lift">
              <p className="text-lg text-foreground/90 leading-relaxed mb-6">
                Je suis un développeur web passionné avec une expertise en <span className="text-primary font-medium">HTML</span>, <span className="text-primary font-medium">CSS</span>, <span className="text-primary font-medium">JavaScript</span> et <span className="text-primary font-medium">React</span>.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Mon objectif est de créer des interfaces utilisateur intuitives et esthétiques tout en garantissant des performances optimales. Je suis constamment à la recherche de nouvelles technologies et méthodologies pour améliorer mes compétences.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Code2, label: "Clean Code", desc: "Code propre et maintenable" },
                { icon: Palette, label: "Design", desc: "UI/UX moderne" },
                { icon: Globe, label: "Responsive", desc: "Tous les écrans" },
                { icon: Terminal, label: "Performance", desc: "Optimisation poussée" },
              ].map((item, i) => (
                <div key={i} className="glass-card rounded-xl p-6 hover-lift text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-primary/10 flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-1">{item.label}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SkillsSection = () => {
  const skills = [
    { name: "HTML5", level: 95 },
    { name: "CSS3 / Tailwind", level: 90 },
    { name: "JavaScript", level: 88 },
    { name: "React", level: 85 },
    { name: "TypeScript", level: 75 },
    { name: "Node.js", level: 70 },
  ];

  return (
    <section id="skills" className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            Mes <span className="gradient-text">compétences</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Technologies que je maîtrise
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto space-y-6">
          {skills.map((skill, index) => (
            <div key={index} className="glass-card rounded-xl p-6 hover-lift">
              <div className="flex justify-between items-center mb-3">
                <span className="font-semibold">{skill.name}</span>
                <span className="text-primary font-medium">{skill.level}%</span>
              </div>
              <div className="h-3 bg-secondary rounded-full overflow-hidden">
                <div 
                  className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-1000"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        
        <div className="flex flex-wrap justify-center gap-3 mt-12">
          {["Git", "VS Code", "Figma", "REST API", "Responsive Design"].map((tag) => (
            <span key={tag} className="skill-badge">{tag}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectsSection = () => {
  const projects = [
    {
      title: "E-Commerce React",
      description: "Une boutique en ligne moderne avec panier, filtres et paiement intégré.",
      tags: ["React", "Tailwind", "Stripe"],
      gradient: "from-primary/20 to-accent/20",
    },
    {
      title: "Dashboard Analytics",
      description: "Tableau de bord interactif avec visualisation de données en temps réel.",
      tags: ["React", "Chart.js", "API"],
      gradient: "from-accent/20 to-primary/20",
    },
    {
      title: "Portfolio Créatif",
      description: "Site portfolio avec animations avancées et design moderne.",
      tags: ["HTML", "CSS", "JavaScript"],
      gradient: "from-primary/20 to-accent/20",
    },
  ];

  return (
    <section id="projects" className="py-32">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            Mes <span className="gradient-text">projets</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Quelques réalisations récentes
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <div key={index} className="group glass-card rounded-2xl overflow-hidden hover-lift">
              <div className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                <Code2 className="w-16 h-16 text-primary/50 group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary">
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

const FAQSection = () => {
  const faqs = [
    {
      question: "Quels types de projets réalisez-vous ?",
      answer: "Je réalise des sites web vitrine, des applications web interactives, des e-commerces, des dashboards et des portfolios. Je m'adapte à vos besoins spécifiques pour créer des solutions sur mesure."
    },
    {
      question: "Quels sont vos délais de réalisation ?",
      answer: "Les délais varient selon la complexité du projet. Un site vitrine simple peut être livré en 1-2 semaines, tandis qu'une application web complexe peut prendre 1-3 mois. Je fournis toujours une estimation précise avant de commencer."
    },
    {
      question: "Proposez-vous un suivi après livraison ?",
      answer: "Oui, je propose un support technique et des mises à jour après la livraison. Je reste disponible pour répondre à vos questions et effectuer des modifications si nécessaire."
    },
    {
      question: "Comment se déroule un projet avec vous ?",
      answer: "Le processus commence par une discussion pour comprendre vos besoins. Ensuite, je crée des maquettes pour validation, puis je développe le projet avec des points réguliers. Enfin, je livre et forme à l'utilisation si nécessaire."
    },
    {
      question: "Travaillez-vous en freelance ou en agence ?",
      answer: "Je travaille en freelance, ce qui me permet d'offrir une relation directe et personnalisée avec mes clients. Vous communiquez directement avec la personne qui réalise votre projet."
    },
  ];

  return (
    <section id="faq" className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            <span className="gradient-text">FAQ</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Questions fréquemment posées
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="glass-card rounded-xl px-6 border-none overflow-hidden"
              >
                <AccordionTrigger className="text-left hover:no-underline hover:text-primary transition-colors py-5 text-base font-semibold">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => {
  return (
    <section id="contact" className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            <span className="gradient-text">Contactez</span>-moi
          </h2>
          <p className="text-muted-foreground text-lg mb-12">
            Vous avez un projet en tête ? N'hésitez pas à me contacter !
          </p>
          
          <div className="glass-card rounded-2xl p-8">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <input 
                  type="text" 
                  placeholder="Votre nom"
                  className="w-full px-4 py-3 rounded-lg bg-secondary/50 border border-border/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
                <input 
                  type="email" 
                  placeholder="Votre email"
                  className="w-full px-4 py-3 rounded-lg bg-secondary/50 border border-border/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
              <textarea 
                placeholder="Votre message"
                rows={5}
                className="w-full px-4 py-3 rounded-lg bg-secondary/50 border border-border/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
              />
              <Button variant="hero" size="lg" className="w-full">
                Envoyer le message
                <Mail className="w-5 h-5" />
              </Button>
            </form>
          </div>
          
          <div className="flex items-center justify-center gap-6 mt-12">
            <a href="mailto:contact@example.com" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
              <Mail className="w-5 h-5" />
              guibe.yoann@yahoo.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-8 border-t border-border/30">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-muted-foreground text-sm">
            © 2024 Portfolio. Tous droits réservés.
          </span>
            <div className="flex items-center gap-4 mt-8 pt-8 border-t border-border">
              <a href="https://github.com/gyoann23" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Github className="w-6 h-6" />
              </a>
              <a href="guibe.yoann@yahoo.com" className="text-muted-foreground hover:text-primary transition-colors">
                <Mail className="w-6 h-6" />
              </a>
            </div>
        </div>
      </div>
    </footer>
  );
};

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <FAQSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
