"use client";
import React from "react";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import Autoplay from "embla-carousel-autoplay";

type Props = {
  children: React.ReactNode;
  swiperClass?: string;
  swiperItemClass?: string;
  delay?: number;
  header?: React.ReactNode;
  showNav?: boolean;
  showArrows?: boolean;
  direction?: "horizontal" | "vertical";
  arrowStyle?: "button" | "chevron";
  setApi?: (api: CarouselApi) => void; // جديد
  autoplay?: boolean;
};

export function SwiperComponent({
  children,
  swiperClass,
  swiperItemClass,
  delay = 3000,
  header,
  showNav = true,
  showArrows = false,
  direction = "horizontal",
  setApi,
  autoplay = true,
}: Props) {
  const slides = React.Children.toArray(children);
  const plugin = React.useRef(
    Autoplay({
      delay: delay,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    }),
  );
  return (
    <Carousel
      orientation={direction}
      setApi={setApi}
      className={cn(
        "w-full",
        direction === "vertical" && "h-full",
        swiperClass,
      )}
      plugins={autoplay ? [plugin.current] : []}
    >
      {(header || showNav) && (
        <div className="flex items-center justify-between gap-4 mb-8">
          {header}
          {showNav && (
            <div className="flex items-center gap-2 shrink-0">
              <CarouselPrevious className="relative translate-0 left-0 size-10 bg-primary text-primary-foreground hover:text-primary-foreground hover:bg-primary/90" />
              <CarouselNext className="relative translate-0 left-0 size-10 bg-primary text-primary-foreground hover:text-primary-foreground hover:bg-primary/90" />
            </div>
          )}
        </div>
      )}
      <CarouselContent >
        {slides.map((slide, index) => (
          <CarouselItem key={index} className={cn(swiperItemClass)}>
            {slide}
          </CarouselItem>
        ))}
      </CarouselContent>
      {showArrows && (
        <>
          <CarouselPrevious />
          <CarouselNext />
        </>
      )}
    </Carousel>
  );
}
