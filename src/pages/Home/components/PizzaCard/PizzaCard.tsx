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
import { Picklist } from '@api/models';
import { useEffect, useState } from 'react';

import { AppButton } from '@components/ui/AppButton';
import { AppToggleGroup } from '@components/ui/AppToggleGroup';

export type PizzaCardProps = {
	pizzaProduct: PizzaMenuProduct;
	doughList: Picklist[];
	sizesList: Picklist[];
};

export const PizzaCard = ({ pizzaProduct, doughList, sizesList }: PizzaCardProps) => {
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
				<StyledPizzaPrice>от {pizzaProduct.price} ₽</StyledPizzaPrice>
				<AppButton $counter={Math.floor(Math.random() * 10)}>+ Добавить</AppButton>
			</StyledPizzaInfo>
		</StyledCard>
	);
};
