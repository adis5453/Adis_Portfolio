"use client";
import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Minus, Plus, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { LiquidButton } from "@/components/ui/liquid-glass-button";

const items = [
  {
    id: "01",
    title: "Who am I?",
    content: [
      <div className="grid pb-12 lg:pt-6 relative gap-8 lg:gap-24 grid-cols-1 md:grid-cols-2" key="01">
        <div className="">
          <p className="text-sm md:text-base leading-relaxed text-foreground/80 text-justify">
            I’m Aditya Singh, a Full Stack Developer dedicated to crafting digital experiences that are robust, highly functional, and visually compelling. Born in 2002 and based between Mumbai and Pune, I am currently pursuing a Bachelor’s Degree in Computer Science (BCA) at Manipal University Jaipur (Feb 2024 - Feb 2027), previously completing my HSC at Thakur Vidya Mandir High School.
            <br /> <br />
            My work blends technical rigor with an eye for clean UI, creating full-stack architectures and interactive products that solve real-world problems. Whether it's designing a precise React dashboard or engineering a complex PostgreSQL database schema to track real-time tokens, my primary focus is delivering excellence at every level of the stack.
          </p>
        </div>
        <div className="space-y-4 md:pr-6 text-sm">
          <h1 className="font-bold tracking-widest text-primary opacity-80 uppercase text-xs">At a Glance</h1>
          <p className="text-foreground/70 leading-relaxed font-mono text-xs">
            Full-Stack Development, React Architecture, Node.js Backends, Database Optimization, UI/UX Precision, SaaS Development
          </p>
        </div>
        <div className="md:absolute md:bottom-0 md:right-0 mt-4 md:mt-0">
          <LiquidButton size="lg" className="md:rounded-r-none md:rounded-b-none h-14 text-xs tracking-wider w-full md:w-auto" asChild>
             <a href="mailto:adis545@icloud.com">Initiate Contact &rarr;</a>
          </LiquidButton>
        </div>
      </div>,
    ],
  },
  {
    id: "02",
    title: "My Experience",
    content: [
      <div className="grid pb-12 lg:pt-6 relative gap-8 lg:gap-24 grid-cols-1 md:grid-cols-2" key="02">
        <div className="space-y-8">
          <div>
             <h3 className="text-lg font-bold text-foreground">Humming Byte Technologies <span className="text-primary text-sm font-normal ml-2">Intern</span></h3>
             <p className="text-xs font-mono text-foreground/50 mb-3">Sept 2025 - Present | Nashik (Hybrid)</p>
             <p className="text-sm leading-relaxed text-foreground/80 text-justify">
               Currently contributing to the development of a Smart Recurring Deposit (RD) system serving 100+ users. I engineered the full-stack architecture using React, Node.js, Express, and PostgreSQL via Supabase. By implementing real-time passbook ledgers, transaction histories, and automated receipt generation, we successfully reduced manual processing time by 70%.
             </p>
          </div>
          <div>
             <h3 className="text-lg font-bold text-foreground">Iraveta Marketing Agency <span className="text-primary text-sm font-normal ml-2">Frontend Developer Intern</span></h3>
             <p className="text-xs font-mono text-foreground/50 mb-3">Feb 2024 - May 2024 | Mumbai (Hybrid)</p>
             <p className="text-sm leading-relaxed text-foreground/80 text-justify">
               Developed and maintained 5+ responsive marketing websites using HTML5, CSS3, Bootstrap, and Tailwind CSS. I implemented 10+ interactive forms connected to PHP/MySQL databases, significantly increasing the agency's lead capture rate by 40% while maintaining a 95% mobile compatibility score through strict mobile-first design principles.
             </p>
          </div>
        </div>
       <div className="space-y-4 md:pr-6 text-sm">
          <h1 className="font-bold tracking-widest text-primary opacity-80 uppercase text-xs">Key Milestones</h1>
          <ul className="text-foreground/70 leading-relaxed font-mono text-xs space-y-2 list-disc list-inside">
             <li>70% reduction in manual processing</li>
             <li>40% increase in lead captures</li>
             <li>100+ active users supported</li>
             <li>95% mobile compatibility achieved</li>
          </ul>
        </div>
      </div>,
    ],
  },
  {
    id: "03",
    title: "What I Build (Projects)",
    content: [
      <div className="grid pb-12 lg:pt-6 relative gap-8 lg:gap-24 grid-cols-1 md:grid-cols-2" key="03">
         <div className="space-y-8">
          <div>
             <div className="flex items-center gap-3">
                <h3 className="text-lg font-bold text-foreground">Arise HRM</h3>
                <a href="https://arisehrm.in" target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline inline-flex items-center gap-1">arisehrm.in <ExternalLink className="w-3 h-3"/></a>
             </div>
             <p className="text-sm leading-relaxed text-foreground/80 text-justify mt-2">
               An enterprise-grade HR Management System handling 200+ employee records. It features strict Role-Based Access Control (RBAC) with Row Level Security, smart geolocation-based attendance tracking, and highly interactive analytics dashboards built with React Query and Zustand to reduce HR workloads by 60%.
             </p>
          </div>
          <div>
             <div className="flex items-center gap-3">
                <h3 className="text-lg font-bold text-foreground">Appointify</h3>
                <a href="https://appointify.in" target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline inline-flex items-center gap-1">appointify.in <ExternalLink className="w-3 h-3"/></a>
             </div>
             <p className="text-sm leading-relaxed text-foreground/80 text-justify mt-2">
               A full-stack SaaS SaaS platform for Appointment & Queue Management serving 50+ merchants. Incorporates an advanced, scalable database schema capable of concurrently managing time-slot booking calendars alongside real-time token queues for over 1000 daily appointments.
             </p>
          </div>
        </div>
       <div className="space-y-4 md:pr-6 text-sm">
          <h1 className="font-bold tracking-widest text-primary opacity-80 uppercase text-xs">Domains</h1>
          <p className="text-foreground/70 leading-relaxed font-mono text-xs">
            SaaS Platforms, Enterprise Dashboards, FinTech Ledgers, HR Management Systems, Real-Time Queueing, Interactive Marketing Sites
          </p>
        </div>
      </div>,
    ],
  },
  {
    id: "04",
    title: "Toolkit & Technologies",
    content: [
      <div className="grid pb-12 lg:pt-6 relative gap-8 lg:gap-24 grid-cols-1 md:grid-cols-2" key="04">
        <div className="">
          <p className="text-sm md:text-base leading-relaxed text-foreground/80 text-justify">
            My development toolkit is designed to maximize velocity without sacrificing performance or scalability. I rely heavily on TypeScript for type-safe reliability across the stack. On the frontend, React paired with Vite or Next.js—styled with Tailwind CSS or Shadcn—forms the backbone of my user interfaces.
            <br /><br />
            On the backend server side, I build robust RESTful environments using Node.js, Express, and Spring Boot, communicating with heavily optimized PostgreSQL or MySQL schemas. I frequently utilize Edge Functions and Supabase for real-time capabilities and seamless authentication flows.
          </p>
        </div>
       <div className="space-y-4 md:pr-6 text-sm">
          <h1 className="font-bold tracking-widest text-primary opacity-80 uppercase text-xs">Stack Overview</h1>
          <p className="text-foreground/70 leading-relaxed font-mono text-xs">
            JavaScript, TypeScript, Java, C, SQL, React, Node.js, Express, Spring Boot, Tailwind CSS, PostgreSQL, MySQL, Supabase, Git, Postman, Vite, React Query, Zustand, Context API
          </p>
        </div>
      </div>,
    ],
  },
];

export function ResumeAccordion() {
  const [openItem, setOpenItem] = React.useState<string>("01");

  return (
    <div className="w-full">
      <Accordion
        type="single"
        value={openItem}
        onValueChange={(val) => setOpenItem(val)}
        collapsible
        className="w-full border-y border-white/10"
      >
        {items.map((item) => {
          const isOpen = openItem === item.id;
          return (
            <AccordionItem value={item.id} key={item.id} className="border-b border-white/10 px-4 md:px-0">
              <AccordionTrigger className="text-left hover:no-underline cursor-pointer [&>svg]:hidden py-7 md:py-9">
                <div className="flex flex-1 items-center gap-8 md:gap-10">
                  <div className="relative md:ml-4 w-6 h-6 shrink-0">
                    <span
                      className={cn(
                        "absolute inset-0 flex items-center justify-center transition-all duration-300 text-primary",
                        isOpen ? "opacity-0 rotate-90 scale-75" : "opacity-100 rotate-0 scale-100"
                      )}
                    >
                      <Plus className="h-6 w-6" />
                    </span>
                    <span
                      className={cn(
                        "absolute inset-0 flex items-center justify-center transition-all duration-300 text-primary",
                        isOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-75"
                      )}
                    >
                      <Minus className="h-6 w-6" />
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl lg:text-4xl font-black tracking-tight">{item.title}</h3>
                </div>
              </AccordionTrigger>
              <AccordionContent className="p-0 mt-6">{item.content}</AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </div>
  );
}
