import { StyledCartWrapper } from './cart.styles';
import EmptyUserCart from './components/EmptyUserCart';
import ShoppingUserCart from './components/ShoppingUserCart';

import { getUserCart } from '@utils/api/cart-service';

const Cart = () => {
	const userCart = getUserCart();

	return (
		<StyledCartWrapper>
			{userCart.length > 0 ? <ShoppingUserCart userCart={userCart} /> : <EmptyUserCart />}
		</StyledCartWrapper>
	);
};

export default Cart;
