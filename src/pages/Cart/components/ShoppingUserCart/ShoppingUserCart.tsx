import { CartItem } from '../CartItem';
import { CartGeneralInfo } from '../CartPageGeneralInfo';
import { CartPageTitle } from '../CartPageTitle';
import { CartTools } from '../CartTools';
import { StyledShoppingCartList, StyledShoppingCartWrapper } from './ShoppingUserCart.styled';
import { useCartContext } from '@context/CartContext';

export const ShoppingUserCart = () => {
	const cart = useCartContext();

	return (
		<StyledShoppingCartWrapper>
			<CartPageTitle userCart={cart.list} />
			<StyledShoppingCartList>
				{cart.list.map((item, index) => (
					<CartItem key={index} pizzaProduct={item} />
				))}
			</StyledShoppingCartList>
			<CartGeneralInfo userCart={cart.list} />
			<CartTools userCart={cart.list} />
		</StyledShoppingCartWrapper>
	);
};
