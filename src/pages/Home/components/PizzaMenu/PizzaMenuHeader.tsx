import { ReactNode } from 'react';
import styled from 'styled-components';

type PizzaMenuHeaderProps = {
	children: ReactNode;
};

const MenuHeader = styled.h2`
	font-size: 32px;
	font-weight: 700;
`;

const PizzaMenuHeader = ({ children }: PizzaMenuHeaderProps) => {
	return <MenuHeader>{children}</MenuHeader>;
};

export default PizzaMenuHeader;
