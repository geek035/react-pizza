import { PizzaCardButton } from '../PizzaCardButton';
import {
	StyledCard,
	StyledPizzaCardToogleItems,
	StyledPizzaImage,
	StyledPizzaInfo,
	StyledPizzaName,
	StyledPizzaPrice,
} from './PizzaCard.styled';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';

import { useAppDispatch, useAppSelector } from '@app/hooks';
import {
	addUserCartAsync,
	selectUserCartList,
	selectUserCartStatus,
} from '@app/slices/userCartSlice';

import { AppSpinner } from '@components/ui/AppSpinner';
import { AppToggleGroup } from '@components/ui/AppToggleGroup';

import { UserCart, UserCartIn } from '@api/CartService';
import { PizzaMenuProduct } from '@api/PizzaService';
import { Picklist } from '@api/models';

export type PizzaCardProps = {
	pizzaProduct: PizzaMenuProduct;
	doughList: Picklist[];
	sizesList: Picklist[];
};

export const PizzaCard = ({ pizzaProduct, doughList, sizesList }: PizzaCardProps) => {
	const [sizeIndex, setSizeIndex] = useState(0);
	const [doughIndex, setDoughIndex] = useState(0);
	const [isLoading, setIsLoading] = useState(false);

	const userCart = useAppSelector(selectUserCartList);
	const userCartStatus = useAppSelector(selectUserCartStatus);
	const dispatch = useAppDispatch();

	useEffect(() => {
		if (userCartStatus.add === 'succeeded' || userCartStatus.add == 'failed') {
			setIsLoading(false);
		}
	}, [dispatch, userCartStatus]);

	function handleAddition() {
		const payload: UserCartIn = {
			dough: doughList.find((dough) => dough.value === pizzaProduct.dough[doughIndex]),
			size: sizesList.find((size) => size.value === pizzaProduct.sizes[sizeIndex]),
			productId: pizzaProduct.id,
		};

		setIsLoading(true);
		dispatch(addUserCartAsync(payload));
	}

	function handleToggle(item: Picklist, list: number[], setter: Dispatch<SetStateAction<number>>) {
		const index = list.findIndex((value) => item.value === value);
		setter(index);
	}

	return (
		<StyledCard>
			<StyledPizzaImage src={pizzaProduct.image} alt={pizzaProduct.name} />
			<StyledPizzaName>{pizzaProduct.name}</StyledPizzaName>
			<StyledPizzaCardToogleItems>
				<AppToggleGroup
					active={pizzaProduct.dough[doughIndex]}
					items={doughList}
					availableItems={pizzaProduct.dough}
					onChange={(dough) => handleToggle(dough, pizzaProduct.dough, setDoughIndex)}
				/>

				<AppToggleGroup
					active={pizzaProduct.sizes[sizeIndex]}
					items={sizesList}
					availableItems={pizzaProduct.sizes}
					onChange={(size) => handleToggle(size, pizzaProduct.sizes, setSizeIndex)}
				/>
			</StyledPizzaCardToogleItems>
			<StyledPizzaInfo>
				<StyledPizzaPrice>от {pizzaProduct.price} ₽</StyledPizzaPrice>
				<PizzaCardButton onClick={handleAddition} $counter={countPizzas(userCart, pizzaProduct)}>
					+ Добавить
				</PizzaCardButton>
			</StyledPizzaInfo>

			<AppSpinner $show={isLoading} />
		</StyledCard>
	);
};

function countPizzas(cart: UserCart[], pizza: PizzaMenuProduct) {
	return cart.reduce((count, item) => count + (item.productId === pizza.id ? item.quantity : 0), 0);
}
