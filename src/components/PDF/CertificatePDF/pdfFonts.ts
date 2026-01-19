import { Font } from '@react-pdf/renderer';

import notoSansGujaratiBold from '@/assets/fonts/NotoSansGujarati-Bold.ttf';
import notoSansGujaratiRegular from '@/assets/fonts/NotoSansGujarati-Regular.ttf';

/**
 * react-pdf only ships a few built-in fonts (Helvetica, Times, Courier).
 * Those do NOT include Gujarati glyphs, so Gujarati text renders as garbled symbols.
 *
 * We register a Gujarati-capable font family once and then switch PDF styles
 * based on the active locale.
 *
 * Note: We register local font files from `src/assets/fonts/`.
 */
let registered = false;

export const ensurePdfFontsRegistered = () => {
  if (registered) return;

  // Noto Sans Gujarati (Regular + Bold)
  Font.register({
    family: 'NotoSansGujarati',
    fonts: [
      {
        src: notoSansGujaratiRegular,
        fontWeight: 'normal',
      },
      {
        src: notoSansGujaratiBold,
        fontWeight: 'bold',
      },
    ],
  });

  registered = true;
};
