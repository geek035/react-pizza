import React from 'react';
import styled, { css } from 'styled-components';

import { borderRadius } from '@utils/styles/properties-consts';

type FilterButtonSizes = keyof typeof FilterButtonSizes;

export type AppFilterButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
	$size?: FilterButtonSizes;
	$active?: boolean;
};

const FilterButtonSizes = {
	md: css`
		height: 46px;
		padding: 14px 18px 16px 18px;
	`,
};

const FilterButton = styled.button<AppFilterButtonProps>`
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

	${({ $size }) => ($size && FilterButtonSizes[$size]) || FilterButtonSizes['md']}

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

const AppFilterButton = ({ children, ...defaultProps }: AppFilterButtonProps) => {
	return <FilterButton {...defaultProps}>{children}</FilterButton>;
};

export default AppFilterButton;
