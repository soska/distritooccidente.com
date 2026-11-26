import { site } from './site';

const { founded, churchCount, region, life } = site.district;

/** Párrafos sobre el distrito, armados solo con los datos ya confirmados. */
const districtParagraphs = [
  [
    'El Distrito Occidente es uno de los distritos de la Iglesia del Nazareno en México y forma parte de la Región Mesoamérica.',
    founded ? `Fue organizado en ${founded}.` : '',
    region ? `Abarca ${region}.` : '',
    churchCount ? `Hoy reúne a ${churchCount} congregaciones.` : '',
  ]
    .filter(Boolean)
    .join(' '),
  life ||
    'Como distrito, nuestras iglesias locales caminan juntas: se acompañan, se reúnen cada año en asamblea y colaboran en ministerios de jóvenes, misiones, discipulado y compasión para servir a sus comunidades.',
];

export const about = {
  title: 'Quiénes somos',
  intro:
    'Una familia de congregaciones nazarenas en el occidente de México, parte de una iglesia presente en todo el mundo.',

  sections: [
    {
      id: 'en-el-mundo',
      title: 'La Iglesia del Nazareno en el mundo',
      paragraphs: [
        'La Iglesia del Nazareno es una iglesia cristiana protestante de la tradición wesleyana de santidad. Nació del deseo de unir a diversos grupos del movimiento de santidad de fines del siglo XIX en una sola iglesia de santidad.',
        'Uno de esos grupos fue la Iglesia del Nazareno organizada en Los Ángeles, California, en 1895 por Phineas F. Bresee y Joseph P. Widney, junto con cerca de 100 personas. En octubre de 1907, en Chicago, se unió con la Asociación de Iglesias Pentecostales de América. Un año después, la mañana del martes 13 de octubre de 1908, en Pilot Point, Texas, se aprobó por voto unánime la unión con la Iglesia de Cristo de la Santidad. Por eso se considera 1908 como el año de organización de la denominación. En 1919, la Quinta Asamblea General adoptó el nombre oficial de Iglesia del Nazareno.',
        'Desde sus inicios, la iglesia tuvo una dimensión internacional; México está entre los primeros países donde la denominación ya tenía iglesias organizadas. Hoy cuenta con aproximadamente 2.5 millones de miembros que se congregan en más de 30,000 iglesias en 165 áreas del mundo.',
      ],
    },
    {
      id: 'en-mexico',
      title: 'La Iglesia del Nazareno en México',
      paragraphs: [
        'México es uno de los primeros campos misioneros de la Iglesia del Nazareno. En 1903, cinco años antes de la organización oficial de la denominación, miembros de la Asociación de Santidad de Texas dirigidos por Samuel M. Stafford, que iba camino a Guatemala, se detuvieron en Tonalá, Chiapas, y comenzaron a predicar la doctrina bíblica de la santidad. En los años siguientes surgieron misiones en lugares como San Jerónimo, Oaxaca (hoy Ciudad Ixtepec), Calera y Tonalá, en Chiapas, y en el estado de Guerrero.',
        'En enero de 1907 llegó a la Ciudad de México el misionero Charles Miller. Ahí se unió a la obra el Dr. Vicente G. Santín, médico y antiguo pastor metodista, quien encontró la experiencia de la entera santificación. Cuando se unificó la Iglesia del Nazareno en octubre de 1908, las obras en México pasaron a formar parte de la nueva denominación, y el 24 de octubre de 1908 se organizó la Primera Iglesia del Nazareno en la Ciudad de México.',
        'Durante la Revolución Mexicana los misioneros extranjeros tuvieron que salir del país, y fueron los laicos de cada misión quienes mantuvieron viva la obra. En octubre de 1919, el Dr. Vicente G. Santín fue nombrado superintendente de la obra en México; el Manual de la iglesia lo reconoce como uno de los líderes nacionales esenciales en la expansión internacional de la denominación. En 1922 se fundó la primera Escuela Bíblica, que después se llamó Seminario Nazareno de México.',
        'Hoy México forma parte de la Región Mesoamérica de la Iglesia del Nazareno. En 2025, México reportó 922 Iglesias del Nazareno, de las cuales 699 están oficialmente organizadas, con un total de 76,778 miembros, en doce distritos Fase 3 y tres distritos Fase 2. En México, la iglesia está constituida legalmente como Iglesia del Nazareno en México, A.R.',
      ],
    },
    {
      id: 'distrito',
      title: 'El Distrito Occidente',
      paragraphs: districtParagraphs,
    },
  ],

  mission: {
    title: 'Nuestra misión',
    statement: `La misión de la Iglesia del Nazareno es ${site.mission.charAt(0).toLowerCase()}${site.mission.slice(1)}`,
    objective: {
      label: 'Objetivo primordial',
      quote:
        'El objetivo primordial de la Iglesia del Nazareno consiste en llevar adelante el reino de Dios por medio de la preservación y propagación de la santidad cristiana, como lo establecen las Escrituras.',
      source: 'Manual de la Iglesia del Nazareno 2023',
    },
  },

  values: {
    title: 'Nuestros valores medulares',
    summary: 'Somos un pueblo cristiano, de santidad y misional.',
    items: [
      {
        title: 'Un pueblo cristiano',
        text: 'Como miembros de la Iglesia universal, nos unimos a todos los creyentes en la proclamación del señorío de Jesucristo y en la afirmación de los credos trinitarios históricos de la fe cristiana. Valoramos nuestra herencia wesleyana de santidad, una forma de entender la fe que es fiel a las Escrituras, la razón, la tradición y la experiencia.',
      },
      {
        title: 'Un pueblo de santidad',
        text: 'Dios, quien es santo, nos llama a una vida de santidad. Creemos que el Espíritu Santo busca hacer en nosotros una segunda obra de gracia, la entera santificación, que nos purifica, nos renueva a la imagen de Dios y nos capacita para amar a Dios y al prójimo. La santidad en la vida del creyente se entiende más claramente como semejanza a Cristo.',
      },
      {
        title: 'Un pueblo misional',
        text: 'Somos un pueblo enviado que, respondiendo al llamado de Cristo y fortalecido por el Espíritu Santo, va por todo el mundo para dar testimonio del señorío de Cristo y colaborar con Dios en la edificación de la iglesia y la expansión de su reino.',
      },
    ],
  },

  characteristics: {
    title: 'Las siete características de la Iglesia del Nazareno',
    items: [
      'Adoración significativa',
      'Coherencia teológica',
      'Evangelismo apasionado',
      'Discipulado intencional',
      'Desarrollo de la iglesia',
      'Liderazgo transformacional',
      'Compasión con propósito',
    ],
  },
};
