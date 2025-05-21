import { PizzaCard } from '../PizzaCard';
import { StyledPizzaMenuList, StyledWrapper } from './PizzaMenu.styled';
import { usePizzaProductsContext } from '@context/PzzaProductsContext/PizzaProductsContext';

import { usePizzaAttributes } from '@pages/Home/hooks';

export const PizzaMenu = () => {
	const pizzaMenuState = usePizzaProductsContext();
	const [doughList, sizesList] = usePizzaAttributes();

	return (
		<StyledWrapper>
			<StyledPizzaMenuList>
				{pizzaMenuState.filtered.map((pizza) => (
					<li key={pizza.id}>
						<PizzaCard
							key={pizza.id}
							pizzaProduct={pizza}
							doughList={doughList}
							sizesList={sizesList}
						/>
					</li>
				))}
			</StyledPizzaMenuList>
		</StyledWrapper>
	);
};
