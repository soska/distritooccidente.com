import { churches } from './churches';
import { site } from './site';

const { churchCount, region } = site.district;

/** Frase sobre el distrito; se adapta a los datos que ya estén confirmados. */
const districtSentence =
  churchCount && region
    ? `hoy nuestro distrito reúne a ${churchCount} iglesias en ${region}`
    : region
      ? `hoy nuestro distrito reúne a congregaciones en ${region}`
      : 'hoy nuestro distrito reúne a congregaciones en el occidente del país';

export const home = {
  hero: {
    eyebrow: site.denomination,
    title: site.name,
    subtitle: site.mission,
    primaryCta: { label: 'Conócenos', href: '/quienes-somos/' },
    secondaryCta: { label: 'Contáctanos', href: '/contacto/' },
  },
  welcome: {
    title: '¡Bienvenido!',
    paragraphs: [
      'Somos el Distrito Occidente de la Iglesia del Nazareno en México, una familia de congregaciones que comparte una misma fe en Jesucristo y un mismo llamado: vivir y anunciar el amor santo de Dios en nuestras comunidades.',
      `La Iglesia del Nazareno es una iglesia cristiana protestante de la tradición wesleyana de santidad, presente en más de 160 áreas del mundo. En México, la obra nazarena comenzó en 1903, y ${districtSentence}.`,
      'Ya sea que busques una iglesia cerca de ti, quieras conocer lo que creemos o necesites comunicarte con la oficina del distrito, aquí encontrarás la información para dar el siguiente paso. Te esperamos con los brazos abiertos.',
    ],
  },
  cards: [
    churches.length > 0
      ? {
          title: 'Encuentra una iglesia',
          text: 'Hay una Iglesia del Nazareno cerca de ti. Conoce las congregaciones del distrito.',
          href: '/iglesias/',
        }
      : {
          title: 'Quiénes somos',
          text: 'Nuestra historia en el mundo y en México, nuestra misión y nuestros valores.',
          href: '/quienes-somos/',
        },
    {
      title: 'Lo que creemos',
      text: 'Una fe wesleyana de santidad, explicada con sencillez, y los 16 Artículos de Fe.',
      href: '/lo-que-creemos/',
    },
    {
      title: 'Contáctanos',
      text: 'Escríbenos si buscas una iglesia, tienes una petición de oración o necesitas información.',
      href: '/contacto/',
    },
  ],
};
