import {
	StyledCartItemCounterButton,
	StyledCartItemCounterNumber,
	StyledCartItemCounterWrapper,
} from './CartItemCounter.styled';

import UserCart from '@utils/interfaces/user-cart.interface';

export type CartItemCounterProps = {
	pizzaProduct: UserCart;
};

export const CartItemCounter = ({ pizzaProduct }: CartItemCounterProps) => {
	return (
		<StyledCartItemCounterWrapper>
			<StyledCartItemCounterButton>-</StyledCartItemCounterButton>
			<StyledCartItemCounterNumber>{pizzaProduct.quantity}</StyledCartItemCounterNumber>
			<StyledCartItemCounterButton>+</StyledCartItemCounterButton>
		</StyledCartItemCounterWrapper>
	);
};
