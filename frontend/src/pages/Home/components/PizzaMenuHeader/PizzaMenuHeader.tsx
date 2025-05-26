import { StyledMenuHeader } from './PizzaMenuHeader.styled';
import { ReactNode } from 'react';

export type PizzaMenuHeaderProps = {
	children: ReactNode;
};

export const PizzaMenuHeader = ({ children }: PizzaMenuHeaderProps) => {
	return <StyledMenuHeader>{children}</StyledMenuHeader>;
};

export default PizzaMenuHeader;
