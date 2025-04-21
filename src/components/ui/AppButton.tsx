import styled, { css } from 'styled-components';

import { borderRadius } from '@utils/styles/properties-consts';
import { ColorRoles } from '@utils/styles/theme';

type ButtonSizes = keyof typeof buttonSizes;

export type AppButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
	$size?: ButtonSizes;
	$variant?: ColorRoles;
};

const buttonSizes = {
	sm: css`
		min-width: 132px;
		padding: 14px 14px;
		height: 40px;
	`,
	md: css`
		min-width: 210px;
		height: 46px;
		padding: 14px 14px;
		letter-spacing: 1.5%;
	`,
	lg: css`
		min-width: 211px;
		height: 55px;
		padding: 18px 18px;
	`,
};

const Button = styled.button<AppButtonProps>`
	border-radius: ${borderRadius.default};

	display: flex;
	align-items: center;
	justify-content: center;

	font-weight: 700;
	letter-spacing: 0;

	transition:
		color 0.5s ease-out,
		background-color 0.5s ease-out;

	${({ $size }) => ($size && buttonSizes[$size]) || buttonSizes['sm']}

	${({ $variant, theme }) => {
		switch ($variant) {
			case 'secondary':
				return css`
					color: ${theme.colorsThemes.secondary.default};
					border: 1px solid ${theme.colorsThemes.secondary.default};

					&:hover {
						color: ${theme.colorsThemes.secondary.hover};
						border-color: ${theme.colorsThemes.secondary.hover};
					}
					&:active {
						color: ${theme.colorsThemes.secondary.active};
						border-color: ${theme.colorsThemes.secondary.active};
					}
				`;

			case 'accent':
				return css`
					color: ${theme.solidColors.white};
					background-color: ${theme.colorsThemes.accent.default};

					&:hover {
						background-color: ${theme.colorsThemes.accent.hover};
					}

					&: active {
						background-color: ${theme.colorsThemes.accent.active};
					}
				`;

			case 'muted':
				return css`
					color: ${theme.colorsThemes.muted.default};
					border: 1px solid ${theme.colorsThemes.muted.default};

					&:hover {
						color: ${theme.colorsThemes.muted.hover}
						border-color: ${theme.colorsThemes.muted.hover}
					}

					&:active {
						color: ${theme.colorsThemes.muted.active}
						border-color: ${theme.colorsThemes.muted.active}
					}
				`;

			default:
				return css`
					color: ${theme.solidColors.white};
					background-color: ${theme.colorsThemes.primary.default};

					&:hover {
						background-color: ${theme.colorsThemes.primary.hover};
					}

					&:active {
						background-color: ${theme.colorsThemes.primary.active};
					}
				`;
		}
	}}
`;

const AppButton = ({ children, ...defaultProps }: AppButtonProps) => {
	return <Button {...defaultProps}>{children}</Button>;
};

export default AppButton;
