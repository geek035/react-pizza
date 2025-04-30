import CartItemCounter from './CartItemCounter';
import CartItemInfo from './CartItemInfo';
import {
	StyledCartItemClearButton,
	StyledCartItemPrice,
	StyledCartItemToolWrapper,
	StyledCartItemWrapper,
} from './cart-item.styles';
import CrossIcon from '@assets/icons/cross-icon.svg';

import UserCart from '@utils/interfaces/user-cart.interface';

type CartItemsProps = {
	pizzaProduct: UserCart;
};

const CartItem = ({ pizzaProduct }: CartItemsProps) => {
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

export default CartItem;
