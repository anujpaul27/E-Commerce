// src/components/Hero.jsx
import { useEffect, useRef, useState } from 'react';

export default function Hero() {
  const slides = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1600&q=80',
      title: 'Summer Collection 2026',
      subtitle: 'Up to 60% OFF on trending styles',
      buttonText: 'Shop Women',
      buttonLink: '/women',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=1600&q=80',
      title: 'New Streetwear Drop',
      subtitle: 'Fresh looks. Limited stock.',
      buttonText: 'Shop Now',
      buttonLink: '/new-arrivals',
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80',
      title: 'Tech & Gadgets Sale',
      subtitle: 'Up to 50% OFF selected items',
      buttonText: 'Explore Tech',
      buttonLink: '/electronics',
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1600&q=80',
      title: 'Home Refresh Deals',
      subtitle: 'Stylish & affordable',
      buttonText: 'Shop Home',
      buttonLink: '/home-living',
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const carouselRef = useRef(null);

  const goToSlide = (index) => {
    if (carouselRef.current) {
      const slideWidth = carouselRef.current.offsetWidth;
      carouselRef.current.scrollTo({
        left: index * slideWidth,
        behavior: 'smooth',
      });
      setCurrentIndex(index);
    }
  };

  const nextSlide = () => {
    const next = (currentIndex + 1) % slides.length;
    goToSlide(next);
  };

  const prevSlide = () => {
    const prev = (currentIndex - 1 + slides.length) % slides.length;
    goToSlide(prev);
  };

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 3000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <div className="hero relative min-h-[70vh] md:min-h-[85vh] overflow-hidden">
      {/* Carousel container */}
      <div
        ref={carouselRef}
        className="carousel w-full h-full snap-x snap-mandatory scroll-smooth"
      >
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            id={`slide${slide.id}`}
            className="carousel-item relative w-full h-full snap-start"
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 hero-content mx-auto text-center text-white px-4 md:px-8 max-w-5xl">
              <div className="max-w-4xl">
                <h1 className="mb-5 text-4xl md:text-6xl lg:text-7xl font-black leading-tight drop-shadow-2xl">
                  {slide.title}
                </h1>
                <p className="mb-8 text-xl md:text-2xl font-light drop-shadow-lg">
                  {slide.subtitle}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href={slide.buttonLink}
                    className="btn btn-primary btn-lg px-10 text-lg shadow-2xl hover:scale-105 transition-transform"
                  >
                    {slide.buttonText}
                  </a>
                  <a
                    href="/shop"
                    className="btn btn-outline btn-lg px-10 text-lg text-white border-white hover:bg-white hover:text-black"
                  >
                    View All
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 btn btn-circle btn-lg bg-base-100/40 backdrop-blur-sm border-none hover:bg-base-100/70 z-20"
      >
        ❮
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 btn btn-circle btn-lg bg-base-100/40 backdrop-blur-sm border-none hover:bg-base-100/70 z-20"
      >
        ❯
      </button>

      {/* Indicators (dots) */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? 'bg-primary w-8'
                : 'bg-white/60 hover:bg-white/90'
            }`}
          />
        ))}
      </div>
    </div>
  );
}