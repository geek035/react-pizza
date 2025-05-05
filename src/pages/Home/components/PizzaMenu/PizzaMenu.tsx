import { PizzaCard } from '../PizzaCard';
import { PizzaMenuHeader } from '../PizzaMenuHeader';
import { StyledPizzaMenuWrapper, StyledWrapper } from './PizzaMenu.styled';
import { getPizzaMenuProducts } from '@api/PizzaService';

export type PizzaMenuProps = {
	filterValue: string;
};

export const PizzaMenu = ({ filterValue }: PizzaMenuProps) => {
	const pizzaProducts = [
		...getPizzaMenuProducts(),
		...getPizzaMenuProducts().map((item) => {
			return { ...item, id: item.id + 4 };
		}),
	];

	return (
		<StyledWrapper>
			<PizzaMenuHeader>{filterValue} пиццы</PizzaMenuHeader>
			<StyledPizzaMenuWrapper>
				{pizzaProducts.map((pizza) => (
					<li>
						<PizzaCard
							key={pizza.id}
							inCartCount={Math.floor(Math.random() * 10)}
							pizzaProduct={pizza}
						/>
					</li>
				))}
			</StyledPizzaMenuWrapper>
		</StyledWrapper>
	);
};
