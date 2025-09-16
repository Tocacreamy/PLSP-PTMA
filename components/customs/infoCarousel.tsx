'use client'

import React from "react";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const InfoCarousel = () => {
  const images = ["/web.jpg", "/web2.jpg"];
  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true })
  );

  return (
    <Carousel
      plugins={[plugin.current]}
      onMouseEnter={plugin.current.stop}
      onMouseLeave={plugin.current.reset}
    >
      <CarouselContent>
        {images.map((image) => (
          <CarouselItem key={image}>
            <Image src={image} alt="image" width={2000} height={2000} />
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
};

export default InfoCarousel;
