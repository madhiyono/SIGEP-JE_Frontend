"use client";

import Autoplay from "embla-carousel-autoplay";

// Components
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

export default function LandingCarousel() {
  return (
    <section className="relative">
      <Carousel
        plugins={[
          Autoplay({
            delay: 5000,
          }),
        ]}
        opts={{
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          <CarouselItem className="bg-[url('/images/landing-carousel/1.webp')] bg-cover bg-center h-[32rem]"></CarouselItem>
          <CarouselItem className="bg-[url('/images/landing-carousel/2.webp')] bg-cover bg-center h-[32rem]"></CarouselItem>
          <CarouselItem className="bg-[url('/images/landing-carousel/3.webp')] bg-cover bg-center h-[32rem]"></CarouselItem>
        </CarouselContent>
      </Carousel>
      <svg
        className="absolute -bottom-0.5 overflow-hidden"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        version="1.1"
        viewBox="0 0 2560 120"
        x="0"
        y="0"
      >
        <polygon
          className="text-amber-200 fill-current"
          points="2560 0 2560 120 0 120"
        ></polygon>
      </svg>
    </section>
  );
}
