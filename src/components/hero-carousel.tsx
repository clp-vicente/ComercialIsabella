"use client";

import {
  Children,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type TouchEvent as ReactTouchEvent,
} from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";

const AUTOPLAY_MS = 12000;

type HeroCarouselProps = {
  labels: string[];
  children: ReactNode;
};

export function HeroCarousel({ labels, children }: HeroCarouselProps) {
  const slides = Children.toArray(children);
  const total = slides.length;
  const [index, setIndex] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (total <= 1) return;

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, AUTOPLAY_MS);

    return () => window.clearInterval(timer);
  }, [total, index]);

  if (total === 0) return null;

  function goTo(nextIndex: number) {
    setIndex(((nextIndex % total) + total) % total);
  }

  function handleTouchStart(event: ReactTouchEvent<HTMLDivElement>) {
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  }

  function handleTouchEnd(event: ReactTouchEvent<HTMLDivElement>) {
    if (!touchStart.current) return;

    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - touchStart.current.x;
    const deltaY = touch.clientY - touchStart.current.y;
    touchStart.current = null;

    if (Math.abs(deltaX) > 55 && Math.abs(deltaX) > Math.abs(deltaY)) {
      goTo(deltaX < 0 ? index + 1 : index - 1);
    }
  }

  const currentLabel = labels[index] ?? "";

  return (
    <section
      className="hero-carousel"
      aria-roledescription="carrusel"
      aria-label="Secciones destacadas"
    >
      <div className="hero-carousel__progress" aria-hidden="true">
        <span
          key={index}
          className="hero-carousel__progress-bar"
          style={{ animationDuration: `${AUTOPLAY_MS}ms` }}
        />
      </div>
      <div
        className="hero-carousel__viewport"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="hero-carousel__track"
          style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}
        >
          {slides.map((slide, slideIndex) => (
            <div
              key={slideIndex}
              className="hero-carousel__slide"
              role="group"
              aria-roledescription="slide"
              aria-label={`${slideIndex + 1} de ${total}: ${labels[slideIndex] ?? ""}`}
              aria-hidden={slideIndex !== index}
              inert={slideIndex !== index ? true : undefined}
            >
              {slide}
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="carousel-arrow carousel-arrow--prev"
        onClick={() => goTo(index - 1)}
        aria-label="Ver sección anterior"
      >
        <ArrowLeftIcon />
      </button>
      <button
        type="button"
        className="carousel-arrow carousel-arrow--next"
        onClick={() => goTo(index + 1)}
        aria-label="Ver sección siguiente"
      >
        <ArrowRightIcon />
      </button>

      <div className="carousel-dots" role="group" aria-label="Elegir sección">
        {labels.map((label, dotIndex) => (
          <button
            key={label}
            type="button"
            className={`carousel-dot${dotIndex === index ? " is-active" : ""}`}
            onClick={() => goTo(dotIndex)}
            aria-label={`Ir a ${label}`}
            aria-current={dotIndex === index ? "true" : undefined}
          >
            <span className="carousel-dot__marker" aria-hidden="true" />
            <span className="carousel-dot__label">{label}</span>
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        Sección {index + 1} de {total}: {currentLabel}
      </p>
    </section>
  );
}
