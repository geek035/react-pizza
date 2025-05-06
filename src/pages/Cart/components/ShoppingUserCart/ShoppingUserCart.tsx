import { CartItem } from '../CartItem';
import { CartGeneralInfo } from '../CartPageGeneralInfo';
import { CartPageTitle } from '../CartPageTitle';
import { CartTools } from '../CartTools';
import { StyledShoppingCartList, StyledShoppingCartWrapper } from './ShoppingUserCart.styled';

import UserCart from '@utils/interfaces/user-cart.interface';

export type ShoppingUserCartProps = {
	userCart: UserCart[];
};

export const ShoppingUserCart = ({ userCart }: ShoppingUserCartProps) => {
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
