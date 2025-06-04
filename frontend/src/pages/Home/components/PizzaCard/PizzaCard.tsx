import { PizzaCardButton } from '../PizzaCardButton';
import {
	StyledCard,
	StyledPizzaCardToogleItems,
	StyledPizzaImage,
	StyledPizzaInfo,
	StyledPizzaName,
	StyledPizzaPrice,
} from './PizzaCard.styled';
import { Dispatch, SetStateAction, useState } from 'react';

import { AppSpinner } from '@components/ui/AppSpinner';
import { AppToggleGroup } from '@components/ui/AppToggleGroup';

import { PicklistItem } from '@api/picklist';
import { PizzaProduct } from '@api/pizzaProduct';
import {
	USER_ID,
	UserCartItem,
	UserCartItemIn,
	useAddUserCartMutation,
	useGetUserCartQuery,
} from '@api/userCart';

export type PizzaCardProps = {
	pizzaProduct: PizzaProduct;
	doughList: PicklistItem[];
	sizesList: PicklistItem[];
};

export const PizzaCard = ({ pizzaProduct, doughList, sizesList }: PizzaCardProps) => {
	const [sizeIndex, setSizeIndex] = useState(0);
	const [doughIndex, setDoughIndex] = useState(0);
	const { data: userCart, isLoading: isGetting } = useGetUserCartQuery(USER_ID);
	const [addUserCart, { isLoading: isAdding }] = useAddUserCartMutation();

	function handleAddition() {
		const payload: UserCartItemIn = {
			userId: USER_ID,
			dough: doughList.find((dough) => dough.value === pizzaProduct.dough[doughIndex]),
			size: sizesList.find((size) => size.value === pizzaProduct.sizes[sizeIndex]),
			productId: pizzaProduct.id,
		};

		addUserCart(payload);
	}

	function handleToggle(
		item: PicklistItem,
		list: number[],
		setter: Dispatch<SetStateAction<number>>
	) {
		const index = list.findIndex((value) => item.value === value);
		setter(index);
	}

	return (
		<StyledCard>
			<StyledPizzaImage src={`/api/static/images/${pizzaProduct.image}`} alt={pizzaProduct.name} />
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

			<AppSpinner $show={isGetting || isAdding} />
		</StyledCard>
	);
};

function countPizzas(cart: UserCartItem[], pizza: PizzaProduct) {
	return cart.reduce((count, item) => count + (item.productId === pizza.id ? item.quantity : 0), 0);
}
