import CartItemCounter from './CartItemCounter';
import CartItemInfo from './CartItemInfo';
import CrossIcon from '@assets/cross-icon.svg';
import styled from 'styled-components';

import UserCart from '@utils/interfaces/user-cart.interface';

type CartItemsProps = {
	pizzaProduct: UserCart;
};

const CartItemWrapper = styled.li`
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
	align-items: center;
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
			<CartItemCounter pizzaProduct={pizzaProduct} />
			<CartItemPrice>{priceSum} ₽</CartItemPrice>
			<CartItemClearButton>
				<CrossIcon />
			</CartItemClearButton>
		</CartItemWrapper>
	);
};

export default CartItem;
