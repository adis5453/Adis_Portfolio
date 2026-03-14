"use client";

import React, { useState } from "react";
import { Download, ExternalLink, ArrowLeft, Sun, Moon } from "lucide-react";
import { LiquidButton } from "@/components/ui/liquid-glass-button";

export function ResumeContent() {
  return (
    <div className="pt-24 sm:pt-32 pb-20 sm:pb-24 px-2 sm:px-6 md:px-16 flex justify-center w-full">
      {/* Controls Bar */}
      <div className="fixed top-6 left-6 z-50 flex gap-3 pointer-events-auto">
        <button 
          onClick={() => window.history.back()}
          className="flex items-center justify-center w-10 h-10 rounded-full border backdrop-blur-md transition-all bg-black/50 border-white/10 hover:bg-white/10 text-white"
          title="Go Back"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
      </div>

      {/* A4 Container - Always White/Light Mode */}
      <div className="w-full max-w-[850px] rounded-xl p-5 sm:p-8 md:p-14 shadow-[0_0_50px_rgba(255,255,255,0.05)] relative bg-white border border-slate-200 text-slate-900">
        
        {/* Floating Download Button */}
        <div className="absolute top-6 right-6 hidden md:block">
           <LiquidButton size="sm" className="gap-2 h-9 px-4 text-xs !bg-slate-900 !text-white hover:!bg-slate-800" asChild>
              <a href="/adis_resume.pdf" download="Aditya_Singh_Resume.pdf">
                <Download className="w-3.5 h-3.5" />
                PDF
              </a>
           </LiquidButton>
        </div>

        {/* --- HEADER --- */}
        <header className="text-center mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-2 sm:mb-3 text-slate-900">
            Aditya Singh
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs sm:text-sm font-medium text-slate-600">
            <a href="mailto:adis545@icloud.com" className="transition-colors hover:text-blue-600">adis545@icloud.com</a>
            <span className="text-slate-300 hidden sm:inline px-1">|</span>
            <a href="tel:+918530051908" className="transition-colors hover:text-blue-600">8530051908</a>
            <span className="text-slate-300 hidden sm:inline px-1">|</span>
            <a href="https://linkedin.com/in/adis5453" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-blue-600">in/adis5453</a>
            <span className="text-slate-300 hidden sm:inline px-1">|</span>
            <a href="https://adis5.netlify.app" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-blue-600 break-all">adis5.netlify.app</a>
          </div>
        </header>

        {/* --- EXPERIENCE --- */}
        <section className="mb-8">
          <h2 className="text-lg font-bold tracking-wider uppercase border-b-2 pb-1 mb-4 text-slate-900 border-blue-500">
            Experience
          </h2>

          <div className="space-y-6">
            {/* Job 1 */}
            <div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-1">
                <h3 className="text-base font-bold text-slate-900">Full Stack Developer Intern</h3>
                <span className="text-sm font-medium text-slate-500">September 2025 - March 2026</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-2">
                <span className="text-sm font-semibold text-blue-600">Humming Byte Technologies</span>
                <span className="text-sm text-slate-500">Nashik, Maharashtra (Hybrid)</span>
              </div>
              <ul className="list-disc list-outside ml-4 space-y-1.5 text-sm leading-relaxed md:text-justify text-slate-700">
                <li>Built a Smart Recurring Deposit (RD) management system serving 100+ users with complete CRUD operations and RESTful API architecture.</li>
                <li>Developed full-stack application using React, Node.js, Express, and PostgreSQL via Supabase backend, reducing manual processing time by 70%.</li>
                <li>Created real-time passbook ledger functionality with transaction history and automated receipt generation, improving customer satisfaction by 85%.</li>
              </ul>
            </div>

            {/* Job 2 */}
            <div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-1">
                <h3 className="text-base font-bold text-slate-900">Frontend Developer Intern</h3>
                <span className="text-sm font-medium text-slate-500">February 2024 - May 2024</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-2">
                <span className="text-sm font-semibold text-blue-600">Iraveta Marketing Agency</span>
                <span className="text-sm text-slate-500">Vasai, Mumbai, Maharashtra (Hybrid)</span>
              </div>
              <ul className="list-disc list-outside ml-4 space-y-1.5 text-sm leading-relaxed md:text-justify text-slate-700">
                <li>Developed and maintained 5+ responsive marketing websites using HTML5, CSS3, Bootstrap, and Tailwind CSS, ensuring optimal user experience across devices.</li>
                <li>Implemented 10+ interactive forms and integrated them with PHP and MySQL databases, increasing lead capture rate by 40%.</li>
                <li>Ensured optimal user experience across devices through mobile-first design principles, achieving 95% mobile compatibility score.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* --- PROJECT --- */}
        <section className="mb-8">
          <h2 className="text-lg font-bold tracking-wider uppercase border-b-2 pb-1 mb-4 text-slate-900 border-blue-500">
            Project
          </h2>

          <div className="space-y-6">
            {/* Project 1 */}
            <div>
              <div className="flex items-baseline gap-2 mb-1">
                <h3 className="text-base font-bold text-slate-900">Arise HRM</h3>
              </div>
              <div className="flex items-center gap-1.5 mb-2 text-sm font-medium text-blue-600">
                <span>Arise HRM</span>
                <span className="text-xs text-slate-300">•</span>
                <a href="https://arisehrm.in" target="_blank" rel="noopener noreferrer" className="hover:underline inline-flex items-center gap-1">
                  arisehrm.in <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <ul className="list-disc list-outside ml-4 space-y-1.5 text-sm leading-relaxed md:text-justify text-slate-700">
                <li>Designed enterprise-grade HR Management System as a high-performance Single Page Application(SPA) managing 200+ employee records.</li>
                <li>Implemented Role-Based Access Control (RBAC) with Row Level Security for 4 user roles (SuperAdmins, HR Managers, Employees, Team Leads).</li>
                <li>Built smart attendance tracking with geolocation-based clock-in/out, automated payroll processing for 50+ employees, and leave management system.</li>
                <li>Developed interactive analytics dashboard with real-time workforce insights using React Query and Zustand, reducing HR administrative tasks by 60%.</li>
                <li>Engineered a scalable leave approval workflow utilizing dynamic notifications and approval hierarchies, significantly enhance compliance and optimize employee self-service functions.</li>
              </ul>
            </div>

            {/* Project 2 */}
            <div>
              <div className="flex items-baseline gap-2 mb-1">
                <h3 className="text-base font-bold text-slate-900">Appointify</h3>
              </div>
              <div className="flex items-center gap-1.5 mb-2 text-sm font-medium text-blue-600">
                <span>Personal Project</span>
                <span className="text-xs text-slate-300">•</span>
                <a href="https://appointify.in" target="_blank" rel="noopener noreferrer" className="hover:underline inline-flex items-center gap-1">
                  Appointify.in <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <ul className="list-disc list-outside ml-4 space-y-1.5 text-sm leading-relaxed md:text-justify text-slate-700">
                <li>Developed full-stack SaaS platform for Appointment & Queue Management supporting 50+ merchants with dual operational modes.</li>
                <li>Engineered flexible database schema supporting Time-Slot Booking (Calendar) and Real-Time Token Queues managing 1000+ daily appointments.</li>
                <li>Integrated optimized SQL queries for dashboard analytics (40% faster load times) and secure authentication flows protecting user data.</li>
                <li>Built responsive mobile-first UI for merchants with real-time queue updates and booking management, achieving 98% uptime.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* --- EDUCATION --- */}
        <section className="mb-8">
          <h2 className="text-lg font-bold tracking-wider uppercase border-b-2 pb-1 mb-4 text-slate-900 border-blue-500">
            Education
          </h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">Bachelor of Computer Applications (BCA)</h3>
              <div className="text-sm font-medium text-slate-500">Manipal University Jaipur</div>
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Higher Secondary Certificate (HSC)</h3>
              <div className="text-sm font-medium text-slate-500">Thakur Vidya Mandir High School & Jr College</div>
            </div>
          </div>
        </section>

        {/* --- SKILLS --- */}
        <section>
          <h2 className="text-lg font-bold tracking-wider uppercase border-b-2 pb-1 mb-4 text-slate-900 border-blue-500">
            Skills
          </h2>
          <div className="space-y-3 sm:space-y-2 text-sm text-slate-700">
            <div className="flex flex-col sm:flex-row sm:gap-4 md:text-justify">
              <span className="font-semibold min-w-[70px] text-slate-900">Languages:</span>
              <span className="leading-relaxed">JavaScript, TypeScript, Java, C, SQL, HTML5, CSS3, PHP</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:gap-4 md:text-justify">
              <span className="font-semibold min-w-[70px] text-slate-900">Frameworks:</span>
              <span className="leading-relaxed">React, Node.js, Express, Spring Boot, Tailwind CSS, Material UI, PostgreSQL, MySQL, Supabase</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:gap-4 md:text-justify">
              <span className="font-semibold min-w-[70px] text-slate-900">Tools:</span>
              <span className="leading-relaxed">Git, GitHub, VS Code, Postman, GitHub Copilot, Vite, React Query, Zustand, Context API</span>
            </div>
          </div>
        </section>

        {/* Mobile Download Button - only visible on small screens */}
        <div className="mt-12 flex justify-center md:hidden">
           <LiquidButton size="lg" className="gap-2 w-full text-sm !bg-slate-900 !text-white hover:!bg-slate-800" asChild>
              <a href="/adis_resume.pdf" download="Aditya_Singh_Resume.pdf">
                <Download className="w-4 h-4" />
                Download PDF Resume
              </a>
           </LiquidButton>
        </div>

      </div>
    </div>
  );
}
