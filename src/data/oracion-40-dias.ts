/**
 * Contenido de la página «40 días de oración» (/p/40-dias-de-oracion/).
 * Instrucciones para grabar y enviar el audio de oración.
 */

export interface InstructionItem {
  /** Texto en negritas al inicio del renglón (opcional) */
  label?: string;
  text: string;
  /** Sub-renglones (viñetas anidadas) */
  sub?: string[];
}

export interface InstructionSection {
  title: string;
  items: InstructionItem[];
}

export const oracion40Dias = {
  title: '40 días de oración',
  intro: 'Instrucciones para grabar y enviar tu audio de oración.',
  /** Correo al que se envía el audio */
  email: 'idn.distrito.occidente@gmail.com',
  /** Asunto del correo */
  subject: 'Audio de oración',

  sections: [
    {
      title: 'Cómo grabar',
      items: [
        {
          text: 'Lo ideal es usar la aplicación de grabación que ya viene en tu celular:',
          sub: [
            'iPhone: abre la app Notas de voz, toca el botón rojo para grabar, habla, y toca de nuevo para detener. Escucha el audio y, si quedó bien, compártelo por WhatsApp.',
            'Android: abre la app Grabadora (en Samsung se llama Grabadora de voz; en otros celulares, Grabadora de Google). Toca grabar, habla, detén el audio y compártelo por WhatsApp.',
          ],
        },
        {
          text: 'Solo si no puedes usar esas apps: grábalo directo en WhatsApp. Abre el chat, mantén presionado el micrófono (o deslízalo hacia arriba para que se quede grabando), habla y envíalo. Es el último recurso, porque así no se puede escuchar ni corregir el audio antes de enviarlo.',
        },
      ],
    },
    {
      title: 'A quién enviarlo',
      items: [
        {
          text: 'Envía tu audio al correo idn.distrito.occidente@gmail.com con el asunto Audio de oración.',
        },
      ],
    },
    {
      title: 'Para que el audio se escuche bien',
      items: [
        {
          label: 'Duración:',
          text: 'corto y conciso, máximo 5 minutos (ideal entre 2 y 3).',
        },
        {
          label: 'Mantente en el tema:',
          text: 'ora por el motivo que te tocó; evita avisos, saludos largos o comentarios fuera del tema.',
        },
        {
          label: 'Estructura sencilla:',
          text: 'saludo breve, menciona el motivo de oración, ora, y cierra con un amén.',
        },
        {
          label: 'Silencio:',
          text: 'graba en un cuarto en silencio, sin tele, música ni ruido de la calle; avisa en casa para que no te interrumpan.',
        },
        {
          label: 'Micrófono:',
          text: 'habla directo al micrófono del celular, a unos 15–20 cm de la boca; no lo tapes con la mano ni con la funda.',
        },
        {
          label: 'Voz clara:',
          text: 'enuncia bien, habla pausado y con volumen normal; no susurres ni grites.',
        },
        {
          label: 'Escúchalo antes de enviarlo:',
          text: 'si se oye ruido o no se entiende algo, grábalo de nuevo.',
        },
        {
          label: 'Nombre del archivo:',
          text: 'guárdalo como "Oración – [motivo] – [fecha]", para que sea fácil identificarlo.',
        },
      ],
    },
  ] satisfies InstructionSection[],
};
