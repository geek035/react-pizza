export type ColorRoles = 'primary' | 'secondary' | 'accent' | 'muted';

interface AppTheme {
	colors: { white: string } & Record<ColorRoles, string>;
}

const theme: AppTheme = {
	colors: {
		primary: '#FE5F1E',
		secondary: '#EB5A1E',
		accent: '#282828',
		muted: '#CACACA',
		white: '#FFFFFF',
	},
};

export default theme;
