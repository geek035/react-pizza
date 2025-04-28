import CanIcon from '@assets/icons/can.svg';
import ShoppingCartIcon from '@assets/icons/shopping-cart-icon.svg';
import styled from 'styled-components';

import UserCart from '@utils/interfaces/user-cart.interface';
import screenBreackpoints from '@utils/styles/screnn-sizes';

type CartPageTitleProps = {
	userCart: UserCart[];
};

const CartTitle = styled.div`
	display: flex;
	justify-content: space-between;

	width: 100%;
`;

const CartHeader = styled.h2`
	display: flex;
	gap: 17px;

	align-items: center;
	font-size: 32px;
	font-weight: 700;
`;

const CartToolButton = styled.button`
	color: #b6b6b6;
	display: flex;
	align-items: center;
	gap: 7px;
`;

const StyledShoppingCartIcon = styled(ShoppingCartIcon)`
	display: none;

	@media screen and (min-width: ${screenBreackpoints.md}) {
		display: inline-block;
	}
`;

const StyledCanIcon = styled(CanIcon)`
	display: none;

	@media screen and (min-width: ${screenBreackpoints.md}) {
		display: inline-block;
	}
`;

const CartPageTitle = ({ userCart }: CartPageTitleProps) => {
	return (
		<CartTitle>
			<CartHeader>
				<StyledShoppingCartIcon /> Корзина
			</CartHeader>
			<CartToolButton>
				<StyledCanIcon /> Очистить корзину
			</CartToolButton>
		</CartTitle>
	);
};

export default CartPageTitle;
