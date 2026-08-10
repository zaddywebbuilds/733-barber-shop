const b = import.meta.env.BASE_URL;
const p = (n: string) => `${b}photos/${n}`;
const s = (n: string) => `${b}services/${n}`;

export const allPhotos = Array.from({ length: 13 }, (_, i) =>
  p(`photo_${String(i + 1).padStart(3, "0")}.jpg`)
);

export const ringPhotos = allPhotos.slice(0, 8);

export const galleryPhotos = allPhotos;

export const heroPhoto = allPhotos[0];

export const sectionPhotos = {
  manifesto1: s("manifesto-1.jpg"),
  manifesto2: s("manifesto-2.jpg"),
  manifesto3: s("manifesto-3.jpg"),
  faq1: allPhotos[11],
  faq2: allPhotos[12],
};
