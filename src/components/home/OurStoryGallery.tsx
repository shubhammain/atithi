
"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const storyImages = [
  {
    id: "story-1",
    src: "https://picsum.photos/seed/story1/800/1200",
    alt: "Happy couple on a beach",
    hint: "couple beach",
  },
  {
    id: "story-2",
    src: "https://picsum.photos/seed/story2/800/1200",
    alt: "Couple hiking in the mountains",
    hint: "couple hiking",
  },
  {
    id: "story-3",
    src: "https://picsum.photos/seed/story3/800/1200",
    alt: "Couple laughing in a cafe",
    hint: "couple cafe",
  },
  {
    id: "story-4",
    src: "https://picsum.photos/seed/story4/800/1200",
    alt: "Couple at a music festival",
    hint: "couple festival",
  },
];

export default function OurStoryGallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const { t } = useLanguage();

  return (
    <div className="grid grid-cols-4 gap-2">
      {storyImages.map((image) => (
        <Dialog key={image.id}>
          <DialogTrigger asChild>
            <div
              className="relative aspect-[3/4] w-full cursor-pointer group overflow-hidden rounded-lg"
              onClick={() => setSelectedImage(image.src)}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                data-ai-hint={image.hint}
              />
               <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </DialogTrigger>
          <DialogContent className="p-0 border-0 max-w-5xl w-full h-[90vh] bg-transparent shadow-none">
             <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-contain"
              />
            <DialogClose className="absolute -top-2 -right-2 z-10 rounded-full bg-background/50 p-1 text-foreground opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
              <X className="h-6 w-6" />
              <span className="sr-only">{t('common.close')}</span>
            </DialogClose>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
}
