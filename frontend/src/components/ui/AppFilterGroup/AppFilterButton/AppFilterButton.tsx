import { FilterButtonSizes } from '@components/ui/constants';
import { StyledFilterButton } from './AppFilterButton.styled';
import React from 'react';

export type AppFilterButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
	$size?: FilterButtonSizes;
	$active?: boolean;
};

export const AppFilterButton = ({ children, ...defaultProps }: AppFilterButtonProps) => {
	return <StyledFilterButton {...defaultProps}>{children}</StyledFilterButton>;
};