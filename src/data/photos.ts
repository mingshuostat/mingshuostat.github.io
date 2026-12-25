import type { ImageMetadata } from 'astro';
import star1 from '../assets/photos/star1.jpg';
import star2 from '../assets/photos/star2.jpg';
import snow from '../assets/photos/snow.jpg';
import rainbow from '../assets/photos/rainbow.jpg';
import sea from '../assets/photos/sea.jpg';
import yellowstone from '../assets/photos/yellowstone.jpg';

export interface Photo {
  image: ImageMetadata;
  /** Full-resolution original, kept at its long-standing public URL. */
  original: string;
  alt: string;
}

const photos = {
  starTrails: {
    image: star2,
    original: '/images/photograph/star2.JPG',
    alt: 'Long exposure of star trails circling above a dark horizon streaked with red and white lights',
  },
  nightSky: {
    image: star1,
    original: '/images/photograph/star1.JPG',
    alt: 'Dense field of stars and a faint glowing band across the night sky, above a hillside lit dim red',
  },
  snow: {
    image: snow,
    original: '/images/photograph/snow.JPG',
    alt: 'Two people standing on a snowy lakeshore, with snow-covered mountains beyond the water',
  },
  saxophone: {
    image: sea,
    original: '/images/photograph/sea.JPG',
    alt: 'Silhouette of a saxophonist in a flat cap playing beside the water at sunset',
  },
  rainbow: {
    image: rainbow,
    original: '/images/photograph/rainbow.JPG',
    alt: 'Rainbow falling onto a sunlit coastal city, seen from a high ridge under heavy clouds',
  },
  mountains: {
    image: yellowstone,
    original: '/images/photograph/yellowstone.jpg',
    alt: 'Two people seated in silhouette, looking through a large window at snow-capped mountains',
  },
} satisfies Record<string, Photo>;

export const featured: Photo = photos.starTrails;

/** Each inner array is one row on wide screens; photos keep their natural proportions. */
export const galleryRows: Photo[][] = [
  [photos.nightSky, photos.snow, photos.saxophone],
  [photos.rainbow, photos.mountains],
];

export const homeTeaser: Photo[] = [photos.nightSky, photos.mountains, photos.snow];
