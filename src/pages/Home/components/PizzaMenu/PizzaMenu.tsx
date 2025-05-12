import { PizzaCard } from '../PizzaCard';
import { PizzaMenuHeader } from '../PizzaMenuHeader';
import { StyledPizzaMenuList, StyledWrapper } from './PizzaMenu.styled';
import { PizzaMenuProduct, getPizzaMenuProducts } from '@api/PizzaService';
import { useEffect, useState } from 'react';

export type PizzaMenuProps = {
	filterValue: string;
};

export const PizzaMenu = ({ filterValue }: PizzaMenuProps) => {
	const [pizzaProducts, setPizzaProducts] = useState<PizzaMenuProduct[]>([]);

	useEffect(() => {
		const fetchPizzaProducts = async () => {
			const response = await getPizzaMenuProducts();
			setPizzaProducts(response);
		};

		fetchPizzaProducts();
	});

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
