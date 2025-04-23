export type ColorRoles = 'primary' | 'secondary' | 'accent' | 'muted';
export type SolidColors = 'white' | 'grey' | 'lightBlue' | 'lightYellow' | 'lightGrey';

type StateColors = {
	default: string;
	hover: string;
	active: string;
};

type AppTheme = {
	colorsThemes: Record<ColorRoles, StateColors>;
	solidColors: Record<SolidColors, string>;
};

const theme: AppTheme = {
	colorsThemes: {
		primary: {
			default: '#FE5F1E',
			hover: 'rgb(231, 98, 45)',
			active: 'rgb(221, 88, 35)',
		},
		secondary: {
			default: '#EB5A1E',
			hover: 'rgb(214, 78, 20)',
			active: 'rgb(187, 63, 9)',
		},
		accent: {
			default: '#282828',
			hover: 'rgb(32, 32, 32)',
			active: 'rgb(26, 26, 26)',
		},
		muted: {
			default: '#CACACA',
			hover: 'rgb(179, 179, 179)',
			active: 'rgb(138, 138, 138)',
		},
	},
	solidColors: {
		white: '#ffffff',
		grey: '#7B7B7B',
		lightGrey: '#2C2C2C',
		lightBlue: '#F3F3F3',
		lightYellow: '#FFDF8C',
	},
};

export default theme;
