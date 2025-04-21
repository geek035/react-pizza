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
	const filters = children instanceof Array ? children.map((child) => <li>{child}</li>) : children;
	return <FilterGroup {...defaultProps}>{filters}</FilterGroup>;
};

export default AppFilterGroup;
