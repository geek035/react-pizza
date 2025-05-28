import { StyledCartWrapper } from './Cart.styled';
import { EmptyUserCart, ShoppingUserCart } from './components';

import { useAppSelector } from '@app/hooks';
import { selectUserCartList } from '@app/slices/userCartSlice';

export const Cart = () => {
	const userCart = useAppSelector(selectUserCartList);

	return (
		<StyledCartWrapper>
			{userCart.length > 0 ? <ShoppingUserCart /> : <EmptyUserCart />}
		</StyledCartWrapper>
	);
};
