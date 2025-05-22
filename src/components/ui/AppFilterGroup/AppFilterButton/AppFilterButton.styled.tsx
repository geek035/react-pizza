import { AppFilterButtonProps } from './AppFilterButton';
import styled, { css } from 'styled-components';

import { borderRadius } from '@app/styles/constants';

import { filterButtonSizes } from '@components/ui/constants';

export const StyledFilterButton = styled.button<AppFilterButtonProps>`
	font-weight: 700;

	display: flex;
	align-items: center;
	justify-content: center;

	border-radius: ${borderRadius.default};
	transition:
		background-color 0.5s ease-out,
		color 0.5s ease-out;

	&:hover {
		background-color: ${({ theme }) => theme.colorsThemes.accent.hover};
	}

	&:active {
		background-color: ${({ theme }) => theme.colorsThemes.accent.active};
	}

	${({ $size }) => ($size && filterButtonSizes[$size]) || filterButtonSizes['md']}

	${({ $active }) =>
		$active
			? css`
					color: ${({ theme }) => theme.solidColors.white};
					background-color: ${({ theme }) => theme.colorsThemes.accent.default};
				`
			: css`
					color: ${({ theme }) => theme.solidColors.lightGrey};

					&:hover {
						color: ${({ theme }) => theme.solidColors.white};
					}
				`}
`;
