import { ButtonVariants } from '../button-variants.style';
import { RuleSet, css } from 'styled-components';

const counterVariants: Record<ButtonVariants, RuleSet> = {
	primary: css`
		color: ${({ theme }) => theme.colorsThemes.secondary.default};
		background-color: ${({ theme }) => theme.solidColors.white};
	`,
	secondary: css`
		color: ${({ theme }) => theme.solidColors.white};
		background-color: ${({ theme }) => theme.colorsThemes.primary.default};
	`,
	accent: css`
		color: ${({ theme }) => theme.colorsThemes.accent.default};
		background-color: ${({ theme }) => theme.solidColors.white};
	`,
	muted: css`
		color: ${({ theme }) => theme.colorsThemes.muted.default};
		border: 1px solid ${({ theme }) => theme.colorsThemes.muted.default};
	`,
};

export default counterVariants;
