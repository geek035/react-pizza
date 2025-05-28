import {
	StyledCartItemCounterButton,
	StyledCartItemCounterNumber,
	StyledCartItemCounterWrapper,
} from './CartItemCounter.styled';

import { UserCart } from '@api/CartService';

export type CartItemCounterProps = {
	pizzaProduct: UserCart;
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
