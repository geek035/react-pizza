import CartItem from './CartItem/CartItem';
import CartGeneralInfo from './CartPageGeneralInfo/CartGeneralInfo';
import CartPageTitle from './CartPageTitle/CartPageTitle';
import CartTools from './CartTools/CartTools';
import { StyledShoppingCartList, StyledShoppingCartWrapper } from './shopping-user-cart.styles';

import UserCart from '@utils/interfaces/user-cart.interface';

type ShoppingUserCartProps = {
	userCart: UserCart[];
};

const ShoppingUserCart = ({ userCart }: ShoppingUserCartProps) => {
	return (
		<StyledShoppingCartWrapper>
			<CartPageTitle userCart={userCart} />
			<StyledShoppingCartList>
				{userCart.map((item, index) => (
					<CartItem key={index} pizzaProduct={item} />
				))}
			</StyledShoppingCartList>
			<CartGeneralInfo userCart={userCart} />
			<CartTools userCart={userCart} />
		</StyledShoppingCartWrapper>
	);
};

export default ShoppingUserCart;
