import { CartItemCounter } from '../CartItemCounter';
import { CartItemInfo } from '../CartItemInfo';
import {
	StyledCartItemClearButton,
	StyledCartItemPrice,
	StyledCartItemToolWrapper,
	StyledCartItemWrapper,
} from './CartItem.styled';
import CrossIcon from '@assets/icons/cross-icon.svg';

import { useAppDispatch } from '@app/hooks';
import { addUserCartAsync, clearUserCartAsync } from '@app/slices/userCartSlice';

import { UserCart, UserCartIn } from '@api/CartService';
import { ClearUserCartIn } from '@api/CartService/clearUserCart';

export type CartItemsProps = {
	pizzaProduct: UserCart;
};

export const CartItem = ({ pizzaProduct }: CartItemsProps) => {
	const dispatch = useAppDispatch();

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
					onDecrement={() => dispatch(clearUserCartAsync(decrementPayload))}
					onIncrement={() => dispatch(addUserCartAsync(incrementPayload))}
					pizzaProduct={pizzaProduct}
				/>
				<StyledCartItemPrice>{priceSum} ₽</StyledCartItemPrice>
				<StyledCartItemClearButton
					onClick={() => dispatch(clearUserCartAsync({ ...decrementPayload, onlyOne: false }))}
				>
					<CrossIcon />
				</StyledCartItemClearButton>
			</StyledCartItemToolWrapper>
		</StyledCartItemWrapper>
	);
};
