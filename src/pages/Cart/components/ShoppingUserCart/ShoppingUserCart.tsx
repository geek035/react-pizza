import { useCartContext } from '../../../../context/CartContext';
import { CartItem } from '../CartItem';
import { CartGeneralInfo } from '../CartPageGeneralInfo';
import { CartPageTitle } from '../CartPageTitle';
import { CartTools } from '../CartTools';
import { StyledShoppingCartList, StyledShoppingCartWrapper } from './ShoppingUserCart.styled';

export const ShoppingUserCart = () => {
	const cart = useCartContext();

	return (
		<StyledShoppingCartWrapper>
			<CartPageTitle onClear={cart.clearUserCart} />
			<StyledShoppingCartList>
				{cart.list.map((item, index) => (
					<CartItem key={index} pizzaProduct={item} />
				))}
			</StyledShoppingCartList>
			<CartGeneralInfo userCart={cart.list} />
			<CartTools />
		</StyledShoppingCartWrapper>
	);
};
