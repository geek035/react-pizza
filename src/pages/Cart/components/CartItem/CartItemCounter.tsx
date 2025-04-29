import {
	CartItemCounterButton,
	CartItemCounterNumber,
	CartItemCounterWrapper,
} from './cart-item-counter.styles';

import UserCart from '@utils/interfaces/user-cart.interface';

type CartItemCounterProps = {
	pizzaProduct: UserCart;
};

const CartItemCounter = ({ pizzaProduct }: CartItemCounterProps) => {
	return (
		<CartItemCounterWrapper>
			<CartItemCounterButton>-</CartItemCounterButton>
			<CartItemCounterNumber>{pizzaProduct.quantity}</CartItemCounterNumber>
			<CartItemCounterButton>+</CartItemCounterButton>
		</CartItemCounterWrapper>
	);
};

export default CartItemCounter;
