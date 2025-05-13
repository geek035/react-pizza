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
	inCartCount: number;
};

export const PizzaCard = ({ pizzaProduct, inCartCount }: PizzaCardProps) => {
	const [doughList, setDoughList] = useState<Picklist[]>([]);
	const [sizesList, setSizesList] = useState<Picklist[]>([]);

	useEffect(() => {
		const fetchPizzaCardPicklists = async () => {
			const [dough, sizes] = await Promise.all([getPizzaDoughPicklist(), getPizzaSizesPicklist()]);
			setDoughList(dough);
			setSizesList(sizes);
		};

		fetchPizzaCardPicklists();
	});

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
				<AppButton $counter={inCartCount}>+ Добавить</AppButton>
			</StyledPizzaInfo>
		</StyledCard>
	);
};
