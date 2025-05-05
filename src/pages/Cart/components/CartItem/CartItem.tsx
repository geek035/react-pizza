import { CartItemCounter } from '../CartItemCounter';
import { CartItemInfo } from '../CartItemInfo';
import {
	StyledCartItemClearButton,
	StyledCartItemPrice,
	StyledCartItemToolWrapper,
	StyledCartItemWrapper,
} from './CartItem.styled';
import { UserCart } from '@api/CartService';
import CrossIcon from '@assets/icons/cross-icon.svg';

export type CartItemsProps = {
	pizzaProduct: UserCart;
};

export const CartItem = ({ pizzaProduct }: CartItemsProps) => {
	const priceSum = Math.floor(pizzaProduct.quantity * pizzaProduct.price);

	return (
		<StyledCartItemWrapper>
			<CartItemInfo pizzaProduct={pizzaProduct} />
			<StyledCartItemToolWrapper>
				<CartItemCounter pizzaProduct={pizzaProduct} />
				<StyledCartItemPrice>{priceSum} ₽</StyledCartItemPrice>
				<StyledCartItemClearButton>
					<CrossIcon />
				</StyledCartItemClearButton>
			</StyledCartItemToolWrapper>
		</StyledCartItemWrapper>
	);
};
