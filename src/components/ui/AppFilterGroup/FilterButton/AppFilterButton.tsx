import { FilterButtonSizes } from './filter-button.sizes';
import { StyledFilterButton } from './filter-button.styles';
import React from 'react';

export type AppFilterButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
	$size?: FilterButtonSizes;
	$active?: boolean;
};

const AppFilterButton = ({ children, ...defaultProps }: AppFilterButtonProps) => {
	return <StyledFilterButton {...defaultProps}>{children}</StyledFilterButton>;
};

export default AppFilterButton;
