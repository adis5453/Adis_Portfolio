"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { PillBase } from "@/components/ui/3d-adaptive-navigation-bar";
import { ResumeContent } from "@/components/ui/resume-page-content";
import { Footer as ModemAnimatedFooter } from "@/components/ui/modem-animated-footer";

export default function ResumePage() {
  const router = useRouter();

  const handleNavigate = (id: string) => {
    const route: Record<string, string> = {
      home: "/",
      about: "/?scrollTo=about",
      projects: "/projects",
      resume: "/resume",
    };
    if (route[id]) {
      router.push(route[id]);
    }
  };

  return (
    <div className="dark min-h-screen bg-black text-white relative selection:bg-primary/30">
      {/* Global Navigation Bar */}
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 pointer-events-auto w-full max-w-2xl px-4 flex justify-center">
        <PillBase onNavigate={handleNavigate} defaultActive="resume" />
      </div>

      <ResumeContent />

      <ModemAnimatedFooter />
    </div>
  );
}
