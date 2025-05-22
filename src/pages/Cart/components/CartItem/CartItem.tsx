import { useCartContext } from '../../../../context/CartContext';
import { CartItemCounter } from '../CartItemCounter';
import { CartItemInfo } from '../CartItemInfo';
import {
	StyledCartItemClearButton,
	StyledCartItemPrice,
	StyledCartItemToolWrapper,
	StyledCartItemWrapper,
} from './CartItem.styled';
import CrossIcon from '@assets/icons/cross-icon.svg';

import { UserCart, UserCartIn } from '@api/CartService';
import { ClearUserCartIn } from '@api/CartService/clearUserCart';

export type CartItemsProps = {
	pizzaProduct: UserCart;
};

export const CartItem = ({ pizzaProduct }: CartItemsProps) => {
	const cart = useCartContext();

	const priceSum = Math.floor(pizzaProduct.quantity * pizzaProduct.price);
	const decrementPayload: ClearUserCartIn = {
		productId: pizzaProduct.productId,
		dough: pizzaProduct.dough,
		size: pizzaProduct.size,
		onlyOne: true,
	};
	const incrementPayload: UserCartIn = {
		productId: pizzaProduct.productId,
		dough: pizzaProduct.dough,
		size: pizzaProduct.size,
	};

	return (
		<StyledCartItemWrapper>
			<CartItemInfo pizzaProduct={pizzaProduct} />
			<StyledCartItemToolWrapper>
				<CartItemCounter
					onDecrement={() => cart.clearUserCart(decrementPayload)}
					onIncrement={() => cart.addToUserCart(incrementPayload)}
					pizzaProduct={pizzaProduct}
				/>
				<StyledCartItemPrice>{priceSum} ₽</StyledCartItemPrice>
				<StyledCartItemClearButton
					onClick={() => cart.clearUserCart({ ...decrementPayload, onlyOne: false })}
				>
					<CrossIcon />
				</StyledCartItemClearButton>
			</StyledCartItemToolWrapper>
		</StyledCartItemWrapper>
	);
};
