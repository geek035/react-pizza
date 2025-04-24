import EmptyUserCart from './EmptyUserCart';
import ShoppingUserCart from './ShoppingUserCart';
import styled from 'styled-components';

import { getUserCart } from '@utils/api/cart-service';

const CartWrapper = styled.div`
	display: flex;
	align-items: center;
	justify-content: center;
`;

const Cart = () => {
	const userCart = getUserCart();

	return (
		<CartWrapper>
			{userCart.length > 0 ? <ShoppingUserCart userCart={userCart} /> : <EmptyUserCart />}
		</CartWrapper>
	);
};

export default Cart;
