import { PizzaCard } from '../PizzaCard';
import { StyledPizzaMenuList, StyledWrapper } from './PizzaMenu.styled';
import { usePizzaProductsContext } from '@context/PizzaProductsContext';

export const PizzaMenu = () => {
	const pizzaMenuState = usePizzaProductsContext();

	return (
		<StyledWrapper>
			<StyledPizzaMenuList>
				{pizzaMenuState.filtered.map((pizza) => (
					<li key={pizza.id}>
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
