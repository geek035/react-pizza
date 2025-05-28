import { RuleSet, css } from 'styled-components';

export type ButtonVariants = 'primary' | 'secondary' | 'accent' | 'muted';

export const buttonVariants: Record<ButtonVariants, RuleSet> = {
	primary: css`
		border: 1px solid;
		color: ${({ theme }) => theme.solidColors.white};
		background-color: ${({ theme }) => theme.colorsThemes.primary.default};

		&:hover {
			background-color: ${({ theme }) => theme.colorsThemes.primary.hover};
		}

		&:active {
			background-color: ${({ theme }) => theme.colorsThemes.primary.active};
		}
	`,
	secondary: css`
		color: ${({ theme }) => theme.colorsThemes.secondary.default};
		border: 1px solid ${({ theme }) => theme.colorsThemes.secondary.default};

		&:hover {
			color: ${({ theme }) => theme.colorsThemes.secondary.hover};
			border-color: ${({ theme }) => theme.colorsThemes.secondary.hover};
		}
		&:active {
			color: ${({ theme }) => theme.colorsThemes.secondary.active};
			border-color: ${({ theme }) => theme.colorsThemes.secondary.active};
		}
	`,
	accent: css`
		color: ${({ theme }) => theme.solidColors.white};
		background-color: ${({ theme }) => theme.colorsThemes.accent.default};

		&:hover {
			background-color: ${({ theme }) => theme.colorsThemes.accent.hover};
		}

		&:active {
			background-color: ${({ theme }) => theme.colorsThemes.accent.active};
		}
	`,
	muted: css`
		color: ${({ theme }) => theme.colorsThemes.muted.default};
		border: 1px solid ${({ theme }) => theme.colorsThemes.muted.default};

		&:hover {
			color: ${({ theme }) => theme.colorsThemes.muted.hover};
			border-color: ${({ theme }) => theme.colorsThemes.muted.hover};
		}

		&:active {
			color: ${({ theme }) => theme.colorsThemes.muted.active};
			border-color: ${({ theme }) => theme.colorsThemes.muted.active};
		}
	`,
};
