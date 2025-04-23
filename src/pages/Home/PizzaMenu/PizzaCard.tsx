import styled from 'styled-components';

import AppCounterButton from '@components/ui/AppCounterButton';
import AppToggleButton from '@components/ui/AppToggleButton';
import AppToggleGroup from '@components/ui/AppToggleGroup';
import AppToggleGroupRow from '@components/ui/AppToggleGroupRow';

import {
	getPizzaCost,
	getPizzaDoughPicklist,
	getPizzaSizesPicklist,
} from '@utils/api/pizza-service';
import PizzaMenuProduct from '@utils/interfaces/pizza-menu-product.interface';

type PizzaCardProps = {
	pizzaProduct: PizzaMenuProduct;
	inCartCount: number;
};

const Card = styled.div`
	display: flex;
	flex-direction: column;
	align-items: center;

	width: 280px;
	min-height: 459px;
`;

const PizzaImage = styled.img`
	width: 260px;
	height: 260px;
	object-fit: cover;
`;

const PizzaName = styled.h4`
	font-size: 20px;
	font-weight: 800;
	text-align: center;
`;

const PizzaInfo = styled.div`
	display: flex;
	align-items: center;
	justify-content: space-between;

	width: 100%;
`;

const PizzaPrice = styled.span`
	font-size: 22px;
	font-weight: 700;
`;

const PizzaCard = ({ pizzaProduct, inCartCount }: PizzaCardProps) => {
	const doughList = getPizzaDoughPicklist();
	const sizesList = getPizzaSizesPicklist();
	const pizzaPrice = getPizzaCost({ id: 1, dough: 101, size: 201 });

	return (
		<Card>
			<PizzaImage src={pizzaProduct.image} alt={pizzaProduct.name} />
			<PizzaName>{pizzaProduct.name}</PizzaName>
			<AppToggleGroup>
				<AppToggleGroupRow>
					{doughList.map((dough) => (
						<AppToggleButton
							$active={pizzaProduct.dough[0] === dough.value}
							$disabled={!pizzaProduct.dough.includes(dough.value)}
						>
							{dough.name}
						</AppToggleButton>
					))}
				</AppToggleGroupRow>
				<AppToggleGroupRow>
					{sizesList.map((size) => (
						<AppToggleButton
							$active={pizzaProduct.sizes[0] === size.value}
							$disabled={!pizzaProduct.sizes.includes(size.value)}
						>
							{size.name}
						</AppToggleButton>
					))}
				</AppToggleGroupRow>
			</AppToggleGroup>
			<PizzaInfo>
				<PizzaPrice>от {pizzaPrice} ₽</PizzaPrice>
				<AppCounterButton counter={inCartCount}>+ Добавить</AppCounterButton>
			</PizzaInfo>
		</Card>
	);
};

export default PizzaCard;
