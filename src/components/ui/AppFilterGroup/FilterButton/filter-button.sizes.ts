export type FilterButtonSizes = 'sm' | 'md' | 'lg';

const filterButtonSizes: Record<FilterButtonSizes, string> = {
	sm: ``,
	md: `
		height: 46px;
		padding: 14px 18px 16px 18px;
	`,
	lg: ``,
};

export default filterButtonSizes;
