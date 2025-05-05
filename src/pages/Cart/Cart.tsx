import { StyledCartWrapper } from './Cart.styled';
import { EmptyUserCart, ShoppingUserCart } from './components';
import { getUserCart } from '@api/CartService';

export const Cart = () => {
	const userCart = getUserCart();

	return (
		<StyledCartWrapper>
			{userCart.length > 0 ? <ShoppingUserCart userCart={userCart} /> : <EmptyUserCart />}
		</StyledCartWrapper>
	);
};
