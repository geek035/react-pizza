import ProximaNovaBold from '../../../public/fonts/proximanova_bold.otf';
import ProximaNovaExtraBold from '../../../public/fonts/proximanova_extrabold.otf';
import ProximaNovaRegular from '../../../public/fonts/proximanova_regular.ttf';
import screenBreackpoints from './screnn-sizes';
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

    --background-clr: ${theme.solidColors.white};
    --background-clr-second: ${theme.solidColors.lightYellow};
  }

  body {
    background-color: var(--background-clr-second);
    display: flex;

    min-height: 100vh;
    width: 100%;
  }

  #root {
    display: flex;
    
    width: 100%;
    height: 100%;
  }
`;

export default GlobalStyles;
