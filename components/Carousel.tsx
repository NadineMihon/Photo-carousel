"use client";

import { useState } from "react";

type Slide = {
    id: number;
    src: string; 
    alt: string;
    title: string;
};

const slides: Slide[] = [
    {
        id: 1,
        src: "/photos/Lizard-skin.jpg",
        alt: "Astrophytum asterias 'Lizard skin'",
        title: "Astrophytum asterias 'Lizard skin'",
    },
    {
        id: 2,
        src: "/photos/Red-flower.jpg",
        alt: "Astrophytum asterias 'Red flower'",
        title: "Astrophytum asterias 'Red flower'",
    },
    {
        id: 3,
        src: "/photos/Star-Shape.jpg",
        alt: "Astrophytum asterias 'Star Shape'",
        title: "Astrophytum asterias 'Star Shape'",
    },
    {
        id: 4,
        src: "/photos/V-type-1.jpg",
        alt: "Astrophytum asterias 'V-type'",
        title: "Astrophytum asterias 'V-type'",
    },
    {
        id: 5,
        src: "/photos/V-type-2.jpg",
        alt: "Astrophytum asterias 'V-type'",
        title: "Astrophytum asterias 'V-type'",
    },
];

export default function Carousel() {
    const [index, setIndex] = useState(0);

    const nextSlide = () => {
        setIndex((current) => (current + 1) % slides.length);
    };

    const prevSlide = () => {
        setIndex((current) => (current - 1 + slides.length) % slides.length);
    };

    return (
        <div className="mx-auto w-full max-w-2xl">
            <div className="relative overflow-hidden rounded-3xl bg-black shadow-2xl">
                <div 
                    className="flex transition-transform duration-700 ease-in-out"
                    style={{ transform: `translateX(-${index * 100}%)` }}
                >
                    {slides.map((slide) => (
                        <div key={slide.id} className="relative min-w-full">
                            <img
                                src={slide.src}
                                alt={slide.alt}
                                className="h-full w-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                            <div className="absolute bottom-6 left-6">
                                <p className="text-sm uppercase tracking-[0.3em] text-white/70">
                                    Фото {slide.id}
                                </p>
                                <h2 className="text-3xl font-semibold text-white">
                                    {slide.title}
                                </h2>
                            </div>
                        </div>
                    ))}
                </div>
                <button
                    onClick={prevSlide}
                    className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/85 px-4 py-2
                        text-black backdrop-blur hover:bg-white"
                    aria-label="Previous slide"
                >
                    ←
                </button>
                <button 
                    onClick={nextSlide}
                    className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/85 px-4 py-2
                        text-black backdrop-blur hover:bg-white"
                        aria-label="Next slide"
                >
                    →
                </button>
                <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
                    {slides.map((slide, i) => (
                        <button 
                            key={slide.id}
                            onClick={() => setIndex(i)}
                            className={`h-3 w-3 rounded-full transition-all ${
                                i === index ? "bg-white scale-125" : "bg-white/50"
                            }`}
                            aria-label={`Перейти к фото ${i + 1}`}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
};