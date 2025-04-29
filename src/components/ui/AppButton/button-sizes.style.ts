export type ButtonSizes = 'sm' | 'md' | 'lg';

export const buttonSizes: Record<ButtonSizes, string> = {
	sm: `
		min-width: 132px;
		padding: 14px 14px;
		min-height: 40px;
	`,
	md: `
		min-width: 210px;
		min-height: 46px;
		padding: 14px 14px;
		letter-spacing: 1.5%;
	`,
	lg: `
		min-width: 211px;
		min-height: 55px;
		padding: 18px 18px;
	`,
};
