import type { ImageMetadata } from 'astro';
import congregacion1 from '@/assets/photos/congregacion-1.jpg';
import congregacion2 from '@/assets/photos/congregacion-2.jpg';
import grupo from '@/assets/photos/grupo.jpg';
import oracionAltar from '@/assets/photos/oracion-altar.jpg';
import predicacion from '@/assets/photos/predicacion.jpg';
import santuario from '@/assets/photos/santuario.jpg';

export interface Photo {
  src: ImageMetadata;
  /** Texto alternativo para lectores de pantalla */
  alt: string;
}

/**
 * Fotografías del sitio (tomadas de la página de Facebook del distrito).
 * Para cambiar una foto: pon el archivo en src/assets/photos/ y cambia el
 * import de arriba. Astro genera automáticamente las versiones optimizadas.
 */
export const photos = {
  oracionAltar: { src: oracionAltar, alt: 'Personas orando de rodillas en el altar de una iglesia' },
  santuario: { src: santuario, alt: 'Pastores y líderes saludándose frente al altar durante un culto distrital' },
  predicacion: { src: predicacion, alt: 'Un pastor ora con las manos levantadas desde el púlpito' },
  grupo: { src: grupo, alt: 'Grupo de pastores y líderes del distrito de pie frente al altar' },
  congregacion1: { src: congregacion1, alt: 'Miembros de la congregación de pie entre las bancas de la iglesia' },
  congregacion2: { src: congregacion2, alt: 'Miembros de la congregación entrando al santuario' },
} satisfies Record<string, Photo>;

/** Fotos de la franja "Vida del distrito" en Inicio. */
export const homeGallery: Photo[] = [photos.congregacion2, photos.grupo, photos.predicacion];
