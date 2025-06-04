import {
	StyledCartItemCounterButton,
	StyledCartItemCounterNumber,
	StyledCartItemCounterWrapper,
} from './CartItemCounter.styled';

import { UserCartItem } from '@api/userCart';

export type CartItemCounterProps = {
	pizzaProduct: UserCartItem;
	onDecrement: () => void;
	onIncrement: () => void;
};

export const CartItemCounter = ({
	pizzaProduct,
	onDecrement,
	onIncrement,
}: CartItemCounterProps) => {
	return (
		<StyledCartItemCounterWrapper>
			<StyledCartItemCounterButton onClick={onDecrement}>-</StyledCartItemCounterButton>
			<StyledCartItemCounterNumber>{pizzaProduct.quantity}</StyledCartItemCounterNumber>
			<StyledCartItemCounterButton onClick={onIncrement}>+</StyledCartItemCounterButton>
		</StyledCartItemCounterWrapper>
	);
};
