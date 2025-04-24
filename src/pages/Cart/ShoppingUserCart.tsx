import CartItem from './CartItem/CartItem';
import CartGeneralInfo from './CartPageGeneralInfo/CartGeneralInfo';
import CartPageTitle from './CartPageTitle/CartPageTitle';
import CartTools from './CartTools/CartTools';
import styled from 'styled-components';

import AppHorizontalDider from '@components/ui/AppHorizontalDivider';

import UserCart from '@utils/interfaces/user-cart.interface';

type ShoppingUserCartProps = {
	userCart: UserCart[];
};

const ShoppingCartWrapper = styled.div`
	display: flex;
	flex-direction: column;
	gap: 30px;

	width: 100%;
	max-width: 821px;
`;

const ShoppingCartList = styled.ul`
	display: flex;
	flex-direction: column;
	gap: 30px;
`;

const ShoppingUserCart = ({ userCart }: ShoppingUserCartProps) => {
	return (
		<ShoppingCartWrapper>
			<CartPageTitle userCart={userCart} />
			<AppHorizontalDider />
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
