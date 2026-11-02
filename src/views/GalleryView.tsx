import React from 'react';
import outdoorImage from '../assets/images/gallery_dee_aksara_outdoor.webp';
import interiorImage from '../assets/images/gallery_dee_aksara_interior.webp';
import diningImage from '../assets/images/gallery_dee_aksara_dining.webp';
import barImage from '../assets/images/gallery_dee_aksara_bar.webp';
import foodImage from '../assets/images/gallery_dee_aksara_food.png';

const galleryImages = [
  {
    src: outdoorImage,
    alt: 'Area luar Dee Aksara dengan tempat duduk dan lampu hangat',
    caption: 'Area luar',
    className: 'sm:col-span-2 sm:row-span-2',
  },
  {
    src: interiorImage,
    alt: 'Suasana ruang duduk Dee Aksara dengan lampu gantung',
    caption: 'Ruang duduk',
    className: '',
  },
  {
    src: barImage,
    alt: 'Area bar Dee Aksara dengan menu papan dan kursi bar',
    caption: 'Area bar',
    className: '',
  },
  {
    src: diningImage,
    alt: 'Ruang makan Dee Aksara dengan meja kayu dan jendela kaca',
    caption: 'Ruang makan',
    className: '',
  },
  {
    src: foodImage,
    alt: 'Sajian nasi Dee Aksara di atas kursi area luar',
    caption: 'Sajian Dee Aksara',
    className: '',
  },
];

export const GalleryView: React.FC = () => (
  <div className="max-w-4xl mx-auto px-8 sm:px-10 py-10 sm:py-16 space-y-10">
    <header className="space-y-3 border-b border-[#263A3A]/10 pb-8">
      <h1 className="font-heading font-semibold text-3xl sm:text-5xl text-[#263A3A] tracking-tight">
        Galeri Dee Aksara
      </h1>
      <p className="text-sm sm:text-base text-[#263A3A]/75 max-w-xl leading-relaxed">
        Lihat suasana ruang dan beberapa sajian yang menemani waktu santai maupun produktifmu.
      </p>
    </header>

    <section aria-label="Foto suasana dan sajian Dee Aksara" className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
      {galleryImages.map((image) => (
        <figure
          key={image.src}
          className={`group relative overflow-hidden rounded-xl border border-[#263A3A]/10 bg-[#EAE8E1] aspect-square ${image.className}`}
        >
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            decoding="async"
            className="gallery-image w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#263A3A]/80 to-transparent px-3 pb-3 pt-10 text-xs font-medium text-white sm:px-4 sm:pb-4">
            {image.caption}
          </figcaption>
        </figure>
      ))}
    </section>
  </div>
);
