"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { SwiperComponent } from "@/components/shared/SwiperComponent";
import type { CarouselApi } from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

type Props = {
  images: string[];
  productName: string;
};

const ProductGallery = ({ images, productName }: Props) => {
  const [mainApi, setMainApi] = useState<CarouselApi>();
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!mainApi) return;
    mainApi.on("select", () => {
      setSelectedIndex(mainApi.selectedScrollSnap());
    });
  }, [mainApi]);

  const handleThumbnailClick = (index: number) => {
    mainApi?.scrollTo(index);
  };

  const hasMultipleImages = images.length > 1;


  if (!hasMultipleImages) {
    return (
      <div className="relative w-full h-full rounded-lg overflow-hidden">
        {images[0] && (
          <Image
            src={images[0]}
            alt={productName}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain"
          />
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-[80px_1fr] gap-4 h-full">
      {/* Thumbnails */}
      <SwiperComponent
        direction="vertical"
        showNav={false}
        showArrows
        swiperClass="max-h-80 my-auto"
        swiperItemClass="basis-1/3"
      >
        {images.map((image, index) => (
          <button
            key={image + index}
            type="button"
            onClick={() => handleThumbnailClick(index)}
            className={cn(
              "relative w-full h-full rounded-lg overflow-hidden border-2 transition-colors",
              selectedIndex === index ? "border-primary" : "border-transparent",
            )}
          >
            <Image
              src={image}
              alt={`${productName} ${index + 1}`}
              fill
              sizes="80px"
              className="object-contain p-1"
            />
          </button>
        ))}
      </SwiperComponent>

      {/* Main Image */}
      <SwiperComponent
        setApi={setMainApi}
        showNav={false}
        autoplay={false}
        swiperClass="h-full"
      >
        {images.map((image, index) => (
          <div
            key={image + index}
            className="relative w-full h-full rounded-lg overflow-hidden"
          >
            <Image
              src={image}
              alt={`${productName} ${index + 1}`}
              fill
              className="object-contain"
            />
          </div>
        ))}
      </SwiperComponent>
    </div>
  );
};

export default ProductGallery;
