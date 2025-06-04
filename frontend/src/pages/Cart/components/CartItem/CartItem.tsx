import { CartItemCounter } from '../CartItemCounter';
import { CartItemInfo } from '../CartItemInfo';
import {
	StyledCartItemClearButton,
	StyledCartItemPrice,
	StyledCartItemToolWrapper,
	StyledCartItemWrapper,
} from './CartItem.styled';
import CrossIcon from '@assets/icons/cross-icon.svg';

import {
	USER_ID,
	UserCartItem,
	UserCartItemClear,
	UserCartItemIn,
	useAddUserCartMutation,
	useClearUserCartMutation,
} from '@api/userCart';

export type CartItemsProps = {
	pizzaProduct: UserCartItem;
};

export const CartItem = ({ pizzaProduct }: CartItemsProps) => {
	const [clearUserCart] = useClearUserCartMutation();
	const [addUserCart] = useAddUserCartMutation();

	const decrementPayload: UserCartItemClear = {
		userId: USER_ID,
		productId: pizzaProduct.productId,
		dough: pizzaProduct.dough,
		size: pizzaProduct.size,
		onlyOne: true,
	};
	const incrementPayload: UserCartItemIn = {
		userId: USER_ID,
		productId: pizzaProduct.productId,
		dough: pizzaProduct.dough,
		size: pizzaProduct.size,
	};

	return (
		<StyledCartItemWrapper>
			<CartItemInfo pizzaProduct={pizzaProduct} />
			<StyledCartItemToolWrapper>
				<CartItemCounter
					onDecrement={() => clearUserCart(decrementPayload)}
					onIncrement={() => addUserCart(incrementPayload)}
					pizzaProduct={pizzaProduct}
				/>
				<StyledCartItemPrice>{pizzaProduct.price} ₽</StyledCartItemPrice>
				<StyledCartItemClearButton
					onClick={() => clearUserCart({ ...decrementPayload, onlyOne: false })}
				>
					<CrossIcon />
				</StyledCartItemClearButton>
			</StyledCartItemToolWrapper>
		</StyledCartItemWrapper>
	);
};
