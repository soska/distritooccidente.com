import type { ImageMetadata } from 'astro';
import congregacion from '@/assets/photos/congregacion.jpg';
import heroPoster from '@/assets/photos/hero-poster.jpg';
import hospitalidad from '@/assets/photos/hospitalidad.jpg';
import oracionAltar from '@/assets/photos/oracion-altar.jpg';
import oracionMinistracion from '@/assets/photos/oracion-ministracion.jpg';
import presentacion from '@/assets/photos/presentacion.jpg';
import reconocimiento from '@/assets/photos/reconocimiento.jpg';
import sesionNegocios from '@/assets/photos/sesion-negocios.jpg';

export interface Photo {
  src: ImageMetadata;
  /** Texto alternativo para lectores de pantalla */
  alt: string;
  /** Qué parte conservar al recortar ('top', 'bottom', 'left'…); por omisión, el centro */
  position?: string;
}

export interface HeroVideo {
  /** Rutas dentro de /public */
  webm: string;
  mp4: string;
  /** Imagen que se muestra mientras carga el video, o en su lugar si el
   *  visitante prefiere movimiento reducido */
  poster: Photo;
}

/**
 * Fotografías del sitio (Asamblea de Distrito).
 * Para cambiar una foto: pon el archivo en src/assets/photos/ y cambia el
 * import de arriba. Astro genera automáticamente las versiones optimizadas.
 */
export const photos = {
  oracionAltar: { src: oracionAltar, alt: 'Personas orando unas por otras en el altar durante la asamblea' },
  congregacion: { src: congregacion, alt: 'La congregación reunida en oración frente al altar' },
  presentacion: { src: presentacion, alt: 'Un grupo de personas de pie al frente del santuario durante la asamblea' },
  sesionNegocios: { src: sesionNegocios, alt: 'La mesa directiva durante la sesión de negocios de la asamblea' },
  oracionMinistracion: { src: oracionMinistracion, alt: 'Una hermana ora imponiendo las manos sobre quienes están en el altar' },
  reconocimiento: { src: reconocimiento, alt: 'Entrega de un reconocimiento a un pastor durante la asamblea', position: 'top' },
  hospitalidad: { src: hospitalidad, alt: 'El equipo de hospitalidad junto a una mesa de postres' },
} satisfies Record<string, Photo>;

/** Video de fondo del hero de Inicio. */
export const heroVideo: HeroVideo = {
  webm: '/video/hero.webm',
  mp4: '/video/hero.mp4',
  poster: { src: heroPoster, alt: '' },
};

/** Fotos de la galería en Inicio. */
export const homeGallery: Photo[] = [
  photos.oracionAltar,
  photos.presentacion,
  photos.sesionNegocios,
  photos.oracionMinistracion,
  photos.reconocimiento,
  photos.hospitalidad,
];
