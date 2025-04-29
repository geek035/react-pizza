import CartItemCounter from './CartItemCounter';
import CartItemInfo from './CartItemInfo';
import {
	CartItemClearButton,
	CartItemPrice,
	CartItemToolWrapper,
	CartItemWrapper,
} from './cart-item.styles';
import CrossIcon from '@assets/icons/cross-icon.svg';

import UserCart from '@utils/interfaces/user-cart.interface';

type CartItemsProps = {
	pizzaProduct: UserCart;
};

const CartItem = ({ pizzaProduct }: CartItemsProps) => {
	const priceSum = Math.floor(pizzaProduct.quantity * pizzaProduct.price);

	return (
		<CartItemWrapper>
			<CartItemInfo pizzaProduct={pizzaProduct} />
			<CartItemToolWrapper>
				<CartItemCounter pizzaProduct={pizzaProduct} />
				<CartItemPrice>{priceSum} ₽</CartItemPrice>
				<CartItemClearButton>
					<CrossIcon />
				</CartItemClearButton>
			</CartItemToolWrapper>
		</CartItemWrapper>
	);
};

export default CartItem;
