import {
	StyledCard,
	StyledPizzaCardToogleItems,
	StyledPizzaImage,
	StyledPizzaInfo,
	StyledPizzaName,
	StyledPizzaPrice,
} from './pizza-card.styles';

import AppButton from '@components/ui/AppButton';
import AppToggleButton from '@components/ui/AppToggleButton';
import AppToggleGroup from '@components/ui/AppToggleGroup';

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

const PizzaCard = ({ pizzaProduct, inCartCount }: PizzaCardProps) => {
	const doughList = getPizzaDoughPicklist();
	const sizesList = getPizzaSizesPicklist();
	const pizzaPrice = getPizzaCost({ id: 1, dough: 101, size: 201 });

	return (
		<StyledCard>
			<StyledPizzaImage src={pizzaProduct.image} alt={pizzaProduct.name} />
			<StyledPizzaName>{pizzaProduct.name}</StyledPizzaName>
			<StyledPizzaCardToogleItems>
				<AppToggleGroup value={pizzaProduct.dough[0]} onChange={() => null}>
					{doughList.map((dough) => (
						<AppToggleButton
							key={dough.id}
							value={dough.value}
							$active={pizzaProduct.dough[0] === dough.value}
							$disabled={!pizzaProduct.dough.includes(dough.value)}
						>
							{dough.name}
						</AppToggleButton>
					))}
				</AppToggleGroup>

				<AppToggleGroup value={pizzaProduct.sizes[0]} onChange={() => null}>
					{sizesList.map((size) => (
						<AppToggleButton
							key={size.id}
							value={size.value}
							$active={pizzaProduct.sizes[0] === size.value}
							$disabled={!pizzaProduct.sizes.includes(size.value)}
						>
							{size.name}
						</AppToggleButton>
					))}
				</AppToggleGroup>
			</StyledPizzaCardToogleItems>
			<StyledPizzaInfo>
				<StyledPizzaPrice>от {pizzaPrice} ₽</StyledPizzaPrice>
				<AppButton $counter={inCartCount}>+ Добавить</AppButton>
			</StyledPizzaInfo>
		</StyledCard>
	);
};

export default PizzaCard;
