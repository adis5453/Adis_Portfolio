import { SplineScene } from "@/components/ui/splite";
import { Card } from "@/components/ui/card";
import { Spotlight } from "@/components/ui/spotlight";
import { SparklesCore } from "@/components/ui/sparkles";
import { PillBase } from "@/components/ui/3d-adaptive-navigation-bar";
import { LiquidButton } from "@/components/ui/liquid-glass-button";
import TextBlockAnimation from "@/components/ui/text-block-animation";
import { AnimatedLetterText } from "@/components/ui/portfolio-text";
import { RollingTextList } from "@/components/ui/rolling-list";
import { MultiStepForm } from "@/components/ui/multistep-form";
import { Footer as ModemAnimatedFooter } from "@/components/ui/modem-animated-footer";
import { IntegrationShowcase, integrationsData } from "@/components/ui/integration-showcase";
import { WordHeroPage } from "@/components/ui/scroll-hero-section";
import { ResumeAccordion } from "@/components/ui/accordion-02-1";
import { Mail, Download, ExternalLink, ArrowDown } from "lucide-react";
import { motion } from "framer-motion";

import { useNavigate } from "react-router-dom";

const ROUTE_MAP: Record<string, string> = {
  home: "/",
  projects: "/projects",
  resume: "/resume",
};

const Index = () => {
  const navigate = useNavigate();

  const handleNavigate = (id: string) => {
    if (id === "about") {
      const element = document.getElementById("about");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }
    const route = ROUTE_MAP[id];
    if (route) navigate(route);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* 3D Pill Navbar */}
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
        <PillBase onNavigate={handleNavigate} />
      </div>

      {/* Hero Section */}
      <Card className="w-full min-h-screen rounded-none border-0 bg-card/50 overflow-hidden relative">
        {/* Left spotlight — from top-left aimed at name */}
        <Spotlight
          id="spotlight-left"
          className="-top-20 left-0 md:-left-[10%] !w-[100%] md:!w-[60%] opacity-0"
        />
        {/* Right spotlight — from top-right aimed at name */}
        <Spotlight
          id="spotlight-right"
          className="-top-20 left-[20%] md:left-[5%] !w-[100%] md:!w-[60%] !animate-spotlight-right opacity-0"
        />

        <div className="flex flex-col md:flex-row min-h-screen md:h-screen w-full">
          {/* Left content — shifted right on desktop for better alignment with sparkles */}
          <div className="flex-1 p-6 pt-24 md:p-16 md:pt-16 md:pl-20 lg:pl-28 relative z-10 flex flex-col justify-center text-center md:text-left items-center md:items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-xs md:text-sm font-mono tracking-widest uppercase text-muted-foreground mb-3 md:mb-4">
                Full Stack Developer
              </p>
              {/* Name — responsive sizing, no clip on any device */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground whitespace-nowrap">
                Aditya <span className="text-primary">Singh</span>
              </h1>

              {/* Sparkles effect — spans full width of name */}
              <div className="relative w-full h-14 md:h-28 mt-3 md:mt-4" style={{
                maskImage: 'radial-gradient(ellipse 90% 100% at 50% 0%, black 30%, transparent 80%)',
                WebkitMaskImage: 'radial-gradient(ellipse 90% 100% at 50% 0%, black 30%, transparent 80%)',
              }}>
                {/* Full-width indigo line */}
                <div className="absolute inset-x-0 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-[2px] blur-sm" />
                <div className="absolute inset-x-0 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-px" />
                {/* Slightly inset sky-blue highlight */}
                <div className="absolute inset-x-[10%] top-0 bg-gradient-to-r from-transparent via-sky-400 to-transparent h-[5px] blur-sm" />
                <div className="absolute inset-x-[10%] top-0 bg-gradient-to-r from-transparent via-sky-400 to-transparent h-px" />

                <SparklesCore
                  background="transparent"
                  minSize={0.4}
                  maxSize={1.4}
                  particleDensity={250}
                  className="w-full h-full"
                  particleColor="#ffffff"
                  speed={1.5}
                />
              </div>
              <p className="mt-4 md:mt-6 text-sm md:text-lg text-muted-foreground max-w-md leading-relaxed mx-auto md:mx-0">
                Crafting high-performance web applications with React, Node.js & Spring Boot.
                Building dynamic products like{" "}
                <a
                  href="https://arisehrm.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline underline-offset-4"
                >
                  Arise HRM
                </a>{" "}
                &{" "}
                <a
                  href="https://appointify.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline underline-offset-4"
                >
                  Appointify
                </a>
                .
              </p>

              <div className="flex flex-wrap gap-3 mt-6 md:mt-8 justify-center md:justify-start">
                <LiquidButton size="lg" className="gap-2 text-sm md:text-base" asChild>
                  <a href="/adis_resume.pdf" download="Aditya_Singh_Resume.pdf">
                    <Download className="w-4 h-4" />
                    Resume
                  </a>
                </LiquidButton>
                <LiquidButton size="lg" variant="outline" className="gap-2 text-sm md:text-base" asChild>
                  <a href="mailto:Adis5453@gmail.com">
                    <Mail className="w-4 h-4" />
                    Contact
                  </a>
                </LiquidButton>
              </div>

              <div className="flex gap-4 mt-6 md:mt-8 text-xs font-mono text-muted-foreground justify-center md:justify-start">
                <span className="flex items-center gap-1">
                  <ExternalLink className="w-3 h-3" /> arisehrm.in
                </span>
                <span className="flex items-center gap-1">
                  <ExternalLink className="w-3 h-3" /> appointify.in
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right content — 3D Scene */}
          <div className="flex-none md:flex-1 relative h-[450px] md:h-auto overflow-hidden">
            <SplineScene
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="w-full h-full scale-[0.85] md:scale-75 origin-center"
            />
          </div>
        </div>
      </Card>

      <WordHeroPage />

      {/* The Details Section holding the Accordion (Moved from About Page) */}
      <section id="about" className="w-full bg-background relative z-30 pt-16 pb-32">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-foreground tracking-tight mb-4">THE ARCHITECTURE<br/>OF A DEVELOPER</h2>
            <div className="w-20 h-1 bg-primary mb-6"></div>
            <p className="text-foreground/70 font-mono text-sm max-w-2xl">
              Exploring the structured breakdown of my technical journey, professional experience, and the tools I utilize to bridge creativity with code.
            </p>
          </div>
          <ResumeAccordion />
        </div>
      </section>

      <IntegrationShowcase
        title="My ~Tech~ Arsenal"
        subtitle="I build robust applications using industry-standard tools and frameworks."
        integrations={integrationsData}
        illustrationSrc="/tech-arsenal-ai.png"
        illustrationAlt="Strategy Illustration"
      />

      {/* Process Section */}
      <section className="min-h-screen flex items-center justify-center px-6 md:px-16 py-24 bg-background">
        <RollingTextList />
      </section>

      {/* Contact Section */}
      <section className="min-h-[80vh] flex flex-col items-center justify-center px-6 md:px-16 py-24 bg-background relative">
        <div className="max-w-lg w-full space-y-8">
          <div className="text-center space-y-3">
            <h2 className="text-3xl md:text-5xl font-black text-foreground">
              <AnimatedLetterText text="Let's Connect." letterToReplace="o" className="text-3xl md:text-5xl" />
            </h2>
            <p className="text-muted-foreground text-sm md:text-base">
              Got a project in mind? Drop me a message.
            </p>
          </div>
          <MultiStepForm />
        </div>
      </section>

      {/* Footer */}
      <ModemAnimatedFooter />
    </div>
  );
};

export default Index;
