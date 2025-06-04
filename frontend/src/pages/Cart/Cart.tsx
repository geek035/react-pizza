import { StyledCartWrapper } from './Cart.styled';
import { EmptyUserCart, ShoppingUserCart } from './components';

import { useAppSelector } from '@app/hooks';

import { selectUserCartLength } from '@api/userCart';

export const Cart = () => {
	const userCartLength = useAppSelector(selectUserCartLength);

	return (
		<StyledCartWrapper>
			{userCartLength > 0 ? <ShoppingUserCart /> : <EmptyUserCart />}
		</StyledCartWrapper>
	);
};
