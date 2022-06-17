import { css } from 'styled-components';

import CalibreRegularWoff from '@fonts/Calibre/Calibre-Regular.woff';
import CalibreRegularWoff2 from '@fonts/Calibre/Calibre-Regular.woff2';
import CalibreMediumWoff from '@fonts/Calibre/Calibre-Medium.woff';
import CalibreMediumWoff2 from '@fonts/Calibre/Calibre-Medium.woff2';
import CalibreSemiboldWoff from '@fonts/Calibre/Calibre-Semibold.woff';
import CalibreSemiboldWoff2 from '@fonts/Calibre/Calibre-Semibold.woff2';

import CalibreRegularItalicWoff from '@fonts/Calibre/Calibre-RegularItalic.woff';
import CalibreRegularItalicWoff2 from '@fonts/Calibre/Calibre-RegularItalic.woff2';
import CalibreMediumItalicWoff from '@fonts/Calibre/Calibre-MediumItalic.woff';
import CalibreMediumItalicWoff2 from '@fonts/Calibre/Calibre-MediumItalic.woff2';
import CalibreSemiboldItalicWoff from '@fonts/Calibre/Calibre-SemiboldItalic.woff';
import CalibreSemiboldItalicWoff2 from '@fonts/Calibre/Calibre-SemiboldItalic.woff2';

import EpilogueRegular from '@fonts/Epilogue/Epilogue-Regular.ttf';
// import EpilogueRegularWoff2 from '@fonts/Epilogue/Epilogue-Regular.woff2';
import EpilogueSemiBold from '@fonts/Epilogue/Epilogue-SemiBold.ttf';
// import EpilogueBoldWoff2 from '@fonts/Epilogue/Epilogue-Bold.woff2';

// import EpilogueRegularItalicWoff from '@fonts/Epilogue/Epilogue-RegularItalic.woff';
// import EpilogueRegularItalicWoff2 from '@fonts/Epilogue/Epilogue-RegularItalic.woff2';
// import EpilogueBoldItalicWoff from '@fonts/Epilogue/Epilogue-BoldItalic.woff';
// import EpilogueBoldItalicWoff2 from '@fonts/Epilogue/Epilogue-BoldItalic.woff2';

const calibreNormalWeights = {
  400: [CalibreRegularWoff, CalibreRegularWoff2],
  500: [CalibreMediumWoff, CalibreMediumWoff2],
  600: [CalibreSemiboldWoff, CalibreSemiboldWoff2],
};

const calibreItalicWeights = {
  400: [CalibreRegularItalicWoff, CalibreRegularItalicWoff2],
  500: [CalibreMediumItalicWoff, CalibreMediumItalicWoff2],
  600: [CalibreSemiboldItalicWoff, CalibreSemiboldItalicWoff2],
};

const epilogueNormalWeights = {
  400: [EpilogueRegular, EpilogueRegular],
  600: [EpilogueSemiBold, EpilogueSemiBold],
};

// const epilogueItalicWeights = {
//   400: [EpilogueRegularItalicWoff, EpilogueRegularItalicWoff2],
//   600: [EpilogueBoldItalicWoff, EpilogueBoldItalicWoff2],
// };

const calibre = {
  name: 'Calibre',
  normal: calibreNormalWeights,
  italic: calibreItalicWeights,
};

const epilogue = {
  name: 'Epilogue',
  normal: epilogueNormalWeights,
  // italic: epilogueItalicWeights,
};

const createFontFaces = (family, style = 'normal') => {
  let styles = '';

  for (const [weight, formats] of Object.entries(family[style])) {
    const ttf = formats[0];
    // const woff2 = formats[1];

    styles += `
      @font-face {
        font-family: '${family.name}';
        src: url(${ttf}) format('ttf');
        font-weight: ${weight};
        font-style: ${style};
        font-display: auto;
      }
    `;
  }

  return styles;
};

const calibreNormal = createFontFaces(calibre);
const calibreItalic = createFontFaces(calibre, 'italic');

const epilogueNormal = createFontFaces(epilogue);
// const epilogueItalic = createFontFaces(epilogue, 'italic');

const Fonts = css`
  ${calibreNormal + calibreItalic + epilogueNormal}
`;

export default Fonts;
