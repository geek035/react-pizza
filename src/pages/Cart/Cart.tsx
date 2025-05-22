import { useCartContext } from '../../context/CartContext';
import { StyledCartWrapper } from './Cart.styled';
import { EmptyUserCart, ShoppingUserCart } from './components';

export const Cart = () => {
	const userCart = useCartContext();

	return (
		<StyledCartWrapper>
			{userCart.list.length > 0 ? <ShoppingUserCart /> : <EmptyUserCart />}
		</StyledCartWrapper>
	);
};
