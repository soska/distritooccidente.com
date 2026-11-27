export interface Person {
  name: string;
  role: string;
  /** Semblanza breve, 2 a 3 líneas (opcional) */
  bio?: string;
  /** Correo institucional en el dominio, nunca personal (opcional) */
  email?: string;
  /** Ruta a la foto dentro de /public, p. ej. '/liderazgo/nombre.jpg' (opcional) */
  photo?: string;
  /** Foto vertical (4:5) para el diseño destacado; si falta se usa `photo` */
  portrait?: string;
}

export interface LeadershipGroup {
  title: string;
  /** Diseño destacado: foto grande y rectangular. Útil mientras el grupo tiene pocas personas. */
  featured?: boolean;
  people: Person[];
}

/**
 * Liderazgo distrital. Mientras `groups` esté vacío, la página no aparece en
 * el menú. No publicar nombres hasta que el liderazgo los apruebe.
 *
 * Ejemplo:
 *   {
 *     title: 'Superintendencia',
      featured: true,
 *     people: [
 *       { name: 'Nombre Apellido', role: 'Superintendente de distrito',
 *         bio: '...', email: 'superintendencia@distritooccidente.com' },
 *     ],
 *   },
 *   { title: 'Junta Consultora de Distrito', people: [...] },
 *   { title: 'Secretaría y Tesorería', people: [...] },
 *   { title: 'Ministerios distritales', people: [...] },
 */
export const leadership = {
  title: 'Liderazgo distrital',
  intro: 'Personas llamadas a servir y acompañar a las iglesias del distrito.',
  paragraphs: [
    'En la Iglesia del Nazareno, las iglesias locales de una misma zona se organizan en un distrito. Cada año, pastores y delegados laicos de todas las congregaciones se reúnen en la Asamblea de Distrito para celebrar lo que Dios ha hecho, rendir informes y elegir a quienes servirán en el liderazgo.',
    'El superintendente de distrito acompaña y supervisa a las iglesias y a sus pastores, con el apoyo de la Junta Consultora de Distrito, integrada por ministros y laicos. Los ministerios distritales —Juventud Nazarena Internacional, Misiones Nazarenas Internacionales y los ministerios de escuela dominical y discipulado— sirven y capacitan a las iglesias locales en cada una de sus áreas.',
  ],
  groups: [
    {
      title: 'Superintendencia',
      featured: true,
      people: [
        {
          name: 'Presbítero David Peña',
          role: 'Superintendente de distrito',
          bio: 'Elegido en noviembre de 2026 en la 46.ª Asamblea de Distrito. Vive en Guadalajara con su esposa, Nelly Valadez, y es pastor de la Primera Iglesia de Guadalajara.',
          photo: '/liderazgo/david-pena.jpg',
          portrait: '/liderazgo/david-pena-retrato.jpg',
        },
      ],
    },
  ] as LeadershipGroup[],
};
