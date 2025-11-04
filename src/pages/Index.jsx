import React from 'react';
import Navbar from "@/components/Navbar";
import LeftPanel from "@/components/LeftPanel";
import RightPanel from "@/components/RightPanel";
import gymBackground from "@/assets/gym-background.jpg";

const Index = () => {
  return (
    <div className="min-h-screen relative">
      {/* Background Image with Overlay */}
      <div className="fixed inset-0 -z-10">
        <img
          src={gymBackground}
          alt="Gym Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/80" />
      </div>

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="container mx-auto px-6 pt-24 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Section */}
          <div className="animate-fade-in">
            <LeftPanel />
          </div>

          {/* Right Section */}
          <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <RightPanel />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
