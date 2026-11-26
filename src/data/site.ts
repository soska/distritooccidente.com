/**
 * Datos generales de la organización. Se usan en el encabezado, el pie de
 * página, la página de contacto y los metadatos.
 *
 * Los campos vacíos ('' o null) simplemente no se muestran en el sitio, así
 * que nunca se publica un marcador de posición. Llénalos conforme el
 * liderazgo los confirme.
 */
export const site = {
  name: 'Distrito Occidente',
  denomination: 'Iglesia del Nazareno',
  fullName: 'Iglesia del Nazareno · Distrito Occidente',
  url: 'https://distritooccidente.com',
  description:
    'Sitio oficial del Distrito Occidente de la Iglesia del Nazareno en México: quiénes somos, lo que creemos y cómo contactarnos.',

  mission: 'Hacer discípulos semejantes a Cristo en las naciones.',

  // --- Datos legales (deben coincidir EXACTAMENTE con la solicitud de Google) ---
  /** Nombre legal exacto, p. ej. con "A.R." — POR CONFIRMAR */
  legalName: '',
  /** Número de registro constitutivo SGAR — POR CONFIRMAR */
  registration: '',

  // --- Oficina distrital — POR CONFIRMAR ---
  address: {
    street: '',
    neighborhood: '',
    city: '',
    state: '',
    zip: '',
    mapUrl: '',
  },
  phone: '',
  officeHours: '',

  // --- Correos ---
  email: 'contacto@distritooccidente.com',
  /** Otros correos institucionales: { label: 'Superintendencia', email: '...' } */
  otherEmails: [] as { label: string; email: string }[],

  // --- Redes sociales (URL completa) ---
  social: {
    facebook: '',
    instagram: '',
    youtube: '',
  },

  // --- Datos del distrito — POR CONFIRMAR ---
  district: {
    /** Año de organización del distrito */
    founded: null as number | null,
    /** Número actual de iglesias */
    churchCount: null as number | null,
    /** Región que abarca, p. ej. "Jalisco, Colima y Nayarit" */
    region: '',
    /** 2 o 3 frases sobre la vida del distrito (asambleas, ministerios, eventos) */
    life: '',
  },
};

export type Site = typeof site;
