import React from 'react';
import { useState } from "react";
import rightHero from "@/assets/right-hero.jpg";
import { Button } from "@/components/ui/button";

const RightPanel = () => {
  const [formData, setFormData] = useState({
    calories,
    workouts,
    goal,
    experience,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted, formData);
  };

  const handleChange = (e: React.ChangeEvent) => {
    setFormData({ ...formData, [e.target.name]);
  };

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      {/* Hero Section */}
      <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
        <img
          src={rightHero}
          alt="Fitness Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-background/30" />
        <div className="absolute inset-0 flex items-center justify-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-center px-6 drop-shadow-lg">
            Your Health,<br />
            <span className="text-primary">Your Power</span>
          </h2>
        </div>
      </div>

      {/* Form Section */}
      <div className="rounded-2xl p-8 shadow-xl border border-border/50 backdrop-blur-sm" style={{ background)' }}>
        <h3 className="text-2xl font-bold text-foreground mb-6">Start Your Journey</h3>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="calories" className="block text-sm font-medium text-foreground/80 mb-2">
              What's your daily calorie intake?
            </label>
            <input
              type="text"
              id="calories"
              name="calories"
              value={formData.calories}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-transparent border border-border/30 rounded-lg text-foreground 
                placeholder
                focus
              placeholder="e.g., 2000 calories"
            />
          </div>

          <div>
            <label htmlFor="workouts" className="block text-sm font-medium text-foreground/80 mb-2">
              How many times do you workout per week?
            </label>
            <input
              type="text"
              id="workouts"
              name="workouts"
              value={formData.workouts}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-transparent border border-border/30 rounded-lg text-foreground 
                placeholder
                focus
              placeholder="e.g., 5 times"
            />
          </div>

          <div>
            <label htmlFor="goal" className="block text-sm font-medium text-foreground/80 mb-2">
              What's your fitness goal?
            </label>
            <input
              type="text"
              id="goal"
              name="goal"
              value={formData.goal}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-transparent border border-border/30 rounded-lg text-foreground 
                placeholder
                focus
              placeholder="e.g., Build muscle"
            />
          </div>

          <div>
            <label htmlFor="experience" className="block text-sm font-medium text-foreground/80 mb-2">
              What's your experience level?
            </label>
            <input
              type="text"
              id="experience"
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-transparent border border-border/30 rounded-lg text-foreground 
                placeholder
                focus
              placeholder="e.g., Intermediate"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-primary hover
              transition-all duration-300 hover)]"
          >
            Get Started
          </Button>
        </form>
      </div>
    </div>
  );
};

export default RightPanel;
