export interface Church {
  /** Nombre, p. ej. 'Iglesia del Nazareno Central' */
  name: string;
  /** Ciudad o zona; se usa para agrupar el directorio */
  city: string;
  pastor?: string;
  /** Calle y número, colonia, municipio, estado, C.P. */
  address?: string;
  /** Enlace de Google Maps */
  mapUrl?: string;
  /** Horarios, p. ej. ['Domingo 11:00 · Culto', 'Miércoles 19:00 · Estudio bíblico'] */
  schedule?: string[];
  /** Solo si la iglesia autoriza publicarlo */
  phone?: string;
  facebook?: string;
  instagram?: string;
}

export const churchesPage = {
  title: 'Iglesias',
  intro:
    'Hay una Iglesia del Nazareno cerca de ti. Encuentra aquí las congregaciones del Distrito Occidente, sus horarios y cómo llegar. ¡Te esperamos!',
  /** Texto que se muestra mientras el directorio no tiene iglesias cargadas. */
  emptyText:
    'Cada iglesia local tiene sus propios horarios de culto. Escríbenos y con gusto te ayudamos a encontrar la congregación más cercana a ti.',
};

/**
 * Directorio de iglesias. Mientras esté vacío, la página no aparece en el menú.
 * Agrega un objeto por iglesia; se agrupan automáticamente por `city`.
 */
export const churches: Church[] = [];
