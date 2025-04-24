import styled from 'styled-components';

import UserCart from '@utils/interfaces/user-cart.interface';

type CartItemInfoProps = {
	pizzaProduct: UserCart;
};

const CartItemInfoWrapper = styled.div`
	display: flex;
	align-items: center;
	gap: 15px;
	width: 100%;
	max-width: 375px;
`;

const CartItemInfoText = styled.div`
	display: flex;
	flex-direction: column;
	gap: 3px;
`;

const CartItemInfoImage = styled.img`
	width: 80px;
	height: 80px;
	object-fit: cover;
`;
const CartItemInfoTitle = styled.p`
	font-size: 22px;
	font-weight: 700;
`;

const CartItemInfoDescription = styled.p`
	font-size: 18px;
	color: #8d8d8d;
`;

const CartItemInfo = ({ pizzaProduct }: CartItemInfoProps) => {
	return (
		<CartItemInfoWrapper>
			<CartItemInfoImage src={pizzaProduct.image} alt={pizzaProduct.name} />
			<CartItemInfoText>
				<CartItemInfoTitle>{pizzaProduct.name}</CartItemInfoTitle>
				<CartItemInfoDescription>
					{pizzaProduct.dough.name}, {pizzaProduct.size.name}
				</CartItemInfoDescription>
			</CartItemInfoText>
		</CartItemInfoWrapper>
	);
};

export default CartItemInfo;
