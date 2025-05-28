import ProximaNovaRegular from '@assets/fonts/ProximaNova-Regular.woff2';
import ProximaNovaBold from '@assets/fonts/Proxima_Nova_Bold.woff';
import ProximaNovaExtraBold from '@assets/fonts/proximanova-extrabold-webfont.woff';
import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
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
  }

  body {
    background-color: ${({ theme }) => theme.solidColors.lightYellow};
    display: flex;

    min-height: 100vh;
    width: 100%;
  }

  #root {
    display: flex;
    justify-content: center;
    
    width: 100%;
    height: 100%;
  }
`;
