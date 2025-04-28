import CartItemCounter from './CartItemCounter';
import CartItemInfo from './CartItemInfo';
import CrossIcon from '@assets/icons/cross-icon.svg';
import styled from 'styled-components';

import UserCart from '@utils/interfaces/user-cart.interface';
import screenBreackpoints from '@utils/styles/screnn-sizes';

type CartItemsProps = {
	pizzaProduct: UserCart;
};

const CartItemWrapper = styled.li`
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
	align-items: center;

	@media screen and (min-width: ${screenBreackpoints.md}) {
		gap: 68px;
	}
`;

const CartItemToolWrapper = styled.div`
	display: flex;
	align-items: center;
	flex-grow: 1;
	justify-content: center;
	gap: 16px;

	@media screen and (min-width: ${screenBreackpoints.md}) {
		justify-content: space-between;
	}
`;

const CartItemPrice = styled.p`
	font-size: 22px;
	font-weight: 700;
`;

const CartItemClearButton = styled.button`
	width: 32px;
	height: 32px;
	border-radius: 50%;
	border: 2px solid #d7d7d7;
`;

const CartItem = ({ pizzaProduct }: CartItemsProps) => {
	const priceSum = Math.floor(pizzaProduct.quantity * pizzaProduct.price);

	return (
		<CartItemWrapper>
			<CartItemInfo pizzaProduct={pizzaProduct} />
			<CartItemToolWrapper>
				<CartItemCounter pizzaProduct={pizzaProduct} />
				<CartItemPrice>{priceSum} ₽</CartItemPrice>
				<CartItemClearButton>
					<CrossIcon />
				</CartItemClearButton>
			</CartItemToolWrapper>
		</CartItemWrapper>
	);
};

export default CartItem;
