import CartItem from './CartItem/CartItem';
import CartGeneralInfo from './CartPageGeneralInfo/CartGeneralInfo';
import CartPageTitle from './CartPageTitle/CartPageTitle';
import CartTools from './CartTools/CartTools';
import { ShoppingCartList, ShoppingCartWrapper } from './shopping-user-cart.styles';

import UserCart from '@utils/interfaces/user-cart.interface';

type ShoppingUserCartProps = {
	userCart: UserCart[];
};

const ShoppingUserCart = ({ userCart }: ShoppingUserCartProps) => {
	return (
		<ShoppingCartWrapper>
			<CartPageTitle userCart={userCart} />
			{/* <AppHorizontalDider /> */}
			<ShoppingCartList>
				{userCart.map((item) => (
					<CartItem pizzaProduct={item} />
				))}
			</ShoppingCartList>
			<CartGeneralInfo userCart={userCart} />
			<CartTools userCart={userCart} />
		</ShoppingCartWrapper>
	);
};

export default ShoppingUserCart;
