import AppFilterButton, { AppFilterButtonProps } from './AppFilterButton';
import React, { ReactElement, ReactNode, useState } from 'react';
import styled from 'styled-components';

type AppFilterGroupProps = Omit<React.HTMLProps<HTMLUListElement>, 'children'> & {
	children:
		| React.ReactElement<React.ComponentProps<typeof AppFilterButton>>
		| React.ReactElement<React.ComponentProps<typeof AppFilterButton>>[];
};

const FilterGroup = styled.ul`
	display: flex;
	flex-wrap: wrap;
	gap: 9px;
`;

const AppFilterGroup = ({ children, ...defaultProps }: AppFilterGroupProps) => {
	return <FilterGroup {...defaultProps}>{children}</FilterGroup>;
};

export default AppFilterGroup;
