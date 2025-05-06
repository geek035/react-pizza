import {
	StyledCard,
	StyledPizzaCardToogleItems,
	StyledPizzaImage,
	StyledPizzaInfo,
	StyledPizzaName,
	StyledPizzaPrice,
} from './PizzaCard.styled';
import {
	PizzaMenuProduct,
	getPizzaCost,
	getPizzaDoughPicklist,
	getPizzaSizesPicklist,
} from '@api/PizzaService';

import { AppButton } from '@components/ui/AppButton';
import { AppToggleGroup } from '@components/ui/AppToggleGroup';
import { AppToggleButton } from '@components/ui/AppToggleGroup/AppToggleButton';

export type PizzaCardProps = {
	pizzaProduct: PizzaMenuProduct;
	inCartCount: number;
};

export const PizzaCard = ({ pizzaProduct, inCartCount }: PizzaCardProps) => {
	const doughList = getPizzaDoughPicklist();
	const sizesList = getPizzaSizesPicklist();
	const pizzaPrice = getPizzaCost({ id: 1, dough: 101, size: 201 });

	return (
		<StyledCard>
			<StyledPizzaImage src={pizzaProduct.image} alt={pizzaProduct.name} />
			<StyledPizzaName>{pizzaProduct.name}</StyledPizzaName>
			<StyledPizzaCardToogleItems>
				<AppToggleGroup
					active={pizzaProduct.dough[0]}
					items={doughList}
					availableItems={pizzaProduct.dough}
					onChange={() => null}
				/>

				<AppToggleGroup
					active={pizzaProduct.sizes[0]}
					items={sizesList}
					availableItems={pizzaProduct.sizes}
					onChange={() => null}
				/>
			</StyledPizzaCardToogleItems>
			<StyledPizzaInfo>
				<StyledPizzaPrice>от {pizzaPrice} ₽</StyledPizzaPrice>
				<AppButton $counter={inCartCount}>+ Добавить</AppButton>
			</StyledPizzaInfo>
		</StyledCard>
	);
};
