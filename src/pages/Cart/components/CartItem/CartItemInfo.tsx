import {
	CartItemInfoDescription,
	CartItemInfoImage,
	CartItemInfoText,
	CartItemInfoTitle,
	CartItemInfoWrapper,
} from './cart-item-info.styles';

import UserCart from '@utils/interfaces/user-cart.interface';

type CartItemInfoProps = {
	pizzaProduct: UserCart;
};

const CartItemInfo = ({ pizzaProduct }: CartItemInfoProps) => {
	return (
		<CartItemInfoWrapper>
			<CartItemInfoImage src={pizzaProduct.image} alt={pizzaProduct.name} />
			<CartItemInfoText>
				<CartItemInfoTitle>{pizzaProduct.name}</CartItemInfoTitle>
				<CartItemInfoDescription>
					{pizzaProduct.dough.name}, {pizzaProduct.size.name}
				</CartItemInfoDescription>
			</CartItemInfoText>
		</CartItemInfoWrapper>
	);
};

export default CartItemInfo;
