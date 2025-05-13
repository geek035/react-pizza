import { PizzaCard } from '../PizzaCard';
import { PizzaMenuHeader } from '../PizzaMenuHeader';
import { StyledPizzaMenuList, StyledWrapper } from './PizzaMenu.styled';
import { PizzaMenuProduct } from '@api/PizzaService';

export type PizzaMenuProps = {
	filterValue: string;
	pizzaProducts: PizzaMenuProduct[];
};

export const PizzaMenu = ({ filterValue, pizzaProducts }: PizzaMenuProps) => {
	return (
		<StyledWrapper>
			<PizzaMenuHeader>{filterValue} пиццы</PizzaMenuHeader>
			<StyledPizzaMenuList>
				{pizzaProducts.map((pizza) => (
					<li>
						<PizzaCard
							key={pizza.id}
							inCartCount={Math.floor(Math.random() * 10)}
							pizzaProduct={pizza}
						/>
					</li>
				))}
			</StyledPizzaMenuList>
		</StyledWrapper>
	);
};
