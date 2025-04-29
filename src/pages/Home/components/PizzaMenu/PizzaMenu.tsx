import PizzaCard from './PizzaCard';
import PizzaMenuHeader from './PizzaMenuHeader';
import { PizzaMenuWrapper, Wrapper } from './pizza-menu.styles';

import { getPizzaMenuProducts } from '@utils/api/pizza-service';

type PizzaMenuProps = {
	filterValue: string;
};

const PizzaMenu = ({ filterValue }: PizzaMenuProps) => {
	const pizzaProducts = [
		...getPizzaMenuProducts(),
		...getPizzaMenuProducts().map((item) => {
			return { ...item, id: item.id + 4 };
		}),
	];

	return (
		<Wrapper>
			<PizzaMenuHeader>{filterValue} пиццы</PizzaMenuHeader>
			<PizzaMenuWrapper>
				{pizzaProducts.map((pizza) => (
					<PizzaCard
						key={pizza.id}
						inCartCount={Math.floor(Math.random() * 10)}
						pizzaProduct={pizza}
					/>
				))}
			</PizzaMenuWrapper>
		</Wrapper>
	);
};

export default PizzaMenu;
