import { PizzaCard } from '../PizzaCard';
import { StyledPizzaMenuList, StyledWrapper } from './PizzaMenu.styled';

import { useAppSelector } from '@app/hooks';

import { usePizzaAttributes } from '@pages/Home/hooks';
import { selectFilteredProductsList } from '@pages/Home/pizzaProductsSlice';

export const PizzaMenu = () => {
	const filteredProducts = useAppSelector(selectFilteredProductsList);
	const [doughList, sizesList] = usePizzaAttributes();

	return (
		<StyledWrapper>
			<StyledPizzaMenuList>
				{filteredProducts.map((pizza) => (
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
