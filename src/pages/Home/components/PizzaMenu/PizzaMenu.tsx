import PizzaCard from './PizzaCard';
import PizzaMenuHeader from './PizzaMenuHeader';
import styled from 'styled-components';

import { getPizzaMenuProducts } from '@utils/api/pizza-service';

type PizzaMenuProps = {
	filterValue: string;
};

const PizzaMenuWrapper = styled.div`
	margin-top: 35px;

	display: flex;
	flex-wrap: wrap;
	justify-content: space-around;
	row-gap: 35px;

	width: 100%;
`;

const Wrapper = styled.div`
	margin-top: 32px;
`;

const PizzaMenu = ({ filterValue }: PizzaMenuProps) => {
	const pizzaProducts = [...getPizzaMenuProducts(), ...getPizzaMenuProducts()];

	return (
		<Wrapper>
			<PizzaMenuHeader>{filterValue} пиццы</PizzaMenuHeader>
			<PizzaMenuWrapper>
				{pizzaProducts.map((pizza) => (
					<PizzaCard inCartCount={Math.floor(Math.random() * 10)} pizzaProduct={pizza} />
				))}
			</PizzaMenuWrapper>
		</Wrapper>
	);
};

export default PizzaMenu;
