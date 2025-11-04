import React from 'react';
import { useState, useEffect } from "react";
import carousel1 from "@/assets/carousel-1.jpg";
import carousel2 from "@/assets/carousel-2.jpg";
import carousel3 from "@/assets/carousel-3.jpg";
import cardProtein from "@/assets/card-protein.jpg";
import cardWorkout from "@/assets/card-workout.jpg";
import cardGear from "@/assets/card-gear.jpg";
import cardSupplements from "@/assets/card-supplements.jpg";

const LeftPanel = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const carouselImages = [carousel1, carousel2, carousel3];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % carouselImages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const cards = [
    { id, image, title,
    { id, image, title,
    { id, image, title,
    { id, image, title,
  ];

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      {/* Rotating Carousel */}
      <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-2xl">
        {carouselImages.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`Carousel ${index + 1}`}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              index === currentImage ? "opacity-100" 
            }`}
          />
        ))}
        <div className="absolute inset-0" style={{ background)' }} />
      </div>

      {/* 2x2 Grid Cards */}
      <div className="grid grid-cols-2 gap-4">
        {cards.map((card) => (
          <div
            key={card.id}
            className="group relative aspect-square rounded-xl overflow-hidden shadow-lg cursor-pointer transition-transform duration-300 hover
          >
            <img
              src={card.image}
              alt={card.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover
            />
            <div className="absolute inset-0" style={{ background)' }} />
            <div className="absolute inset-0 flex items-end justify-center pb-6">
              <h3 className="text-foreground text-lg font-bold tracking-wide">{card.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LeftPanel;
