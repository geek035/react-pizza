import { StyledCartWrapper } from './Cart.styled';
import { EmptyUserCart, ShoppingUserCart } from './components';
import { useCartContext } from '@context/CartContext';

export const Cart = () => {
	const userCart = useCartContext();

	return (
		<StyledCartWrapper>
			{userCart.list.length > 0 ? <ShoppingUserCart /> : <EmptyUserCart />}
		</StyledCartWrapper>
	);
};
