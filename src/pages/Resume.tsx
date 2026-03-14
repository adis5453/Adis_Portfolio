import React from "react";
import { useNavigate } from "react-router-dom";
import { PillBase } from "@/components/ui/3d-adaptive-navigation-bar";
import { ResumeContent } from "@/components/ui/resume-page-content";
import { Footer as ModemAnimatedFooter } from "@/components/ui/modem-animated-footer";

const Resume = () => {
  const navigate = useNavigate();

  const handleNavigate = (id: string) => {
    const route: Record<string, string> = {
      home: "/",
      projects: "/projects",
      resume: "/resume",
    };
    if (route[id]) {
      navigate(route[id]);
    }
  };

  return (
    <div className="dark min-h-screen bg-black text-white relative selection:bg-primary/30 flex flex-col items-center">
      {/* Global Navigation Bar */}
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 pointer-events-auto w-full max-w-2xl px-4 flex justify-center">
        <PillBase onNavigate={handleNavigate} defaultActive="resume" />
      </div>

      <div className="w-full">
         <ResumeContent />
      </div>

      <ModemAnimatedFooter />
    </div>
  );
};

export default Resume;
