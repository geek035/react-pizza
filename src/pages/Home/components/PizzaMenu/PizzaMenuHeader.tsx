import { ReactNode } from 'react';
import styled from 'styled-components';

type PizzaMenuHeaderProps = {
	children: ReactNode;
};

const StyledMenuHeader = styled.h2`
	font-size: 32px;
	font-weight: 700;
`;

const PizzaMenuHeader = ({ children }: PizzaMenuHeaderProps) => {
	return <StyledMenuHeader>{children}</StyledMenuHeader>;
};

export default PizzaMenuHeader;
