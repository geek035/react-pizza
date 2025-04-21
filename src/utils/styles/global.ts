import ProximaNovaBold from '../../../public/fonts/proximanova_bold.otf';
import ProximaNovaExtraBold from '../../../public/fonts/proximanova_extrabold.otf';
import ProximaNovaRegular from '../../../public/fonts/proximanova_regular.ttf';
import theme from './theme';
import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  @font-face {
    font-family: "Proxima Nova";
    src: url(${ProximaNovaRegular}) format("opentype");
    font-weight: 400;
    font-display: swap;
  }

  @font-face {
    font-family: "Proxima Nova";
    src: url(${ProximaNovaBold}) format("opentype");
    font-weight: 700;
    font-display: swap;
  }

  @font-face {
    font-family: "Proxima Nova";
    src: url(${ProximaNovaExtraBold}) format("opentype");
    font-weight: 800;
    font-display: swap;
  }

  :root {
    font-family: "Proxima Nova", sans-serif;
    font-size: 16px;
    line-heigth: 100%;
    letter-spacing: 1%;

    --background-clr: ${theme.solidColors.white}
  }
`;

export default GlobalStyles;
