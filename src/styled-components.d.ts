import theme from './utils/styles/theme';
import type { CSSProp } from 'styled-components';

type ThemeType = typeof theme;

declare module 'styled-components' {
	export interface DefaultTheme extends ThemeType {}
}

declare module 'react' {
	interface DOMAttributes<T> {
		css?: CSSProp;
	}
}
