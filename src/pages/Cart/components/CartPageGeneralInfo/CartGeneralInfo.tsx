import styled from 'styled-components';

import UserCart from '@utils/interfaces/user-cart.interface';

type CartGeneralInfoProps = {
	userCart: UserCart[];
};

const CartGeneralInfoWrapper = styled.div`
	display: flex;
	align-items: center;
	justify-content: space-between;
`;

const CartGeneralInfoText = styled.p`
	font-size: 22px;
`;

const CartQuantityStyled = styled.span`
	font-weight: 700;
`;

const CartPriceStyled = styled.span`
	font-weight: 700;
	color: ${({ theme }) => theme.colorsThemes.primary.default};
`;

const CartGeneralInfo = ({ userCart }: CartGeneralInfoProps) => {
	const quantity = getPizzaQuantity(userCart);
	const price = getCartPrice(userCart);

	return (
		<CartGeneralInfoWrapper>
			<CartGeneralInfoText>
				Всего пицц: <CartQuantityStyled>{quantity}</CartQuantityStyled>
			</CartGeneralInfoText>
			<CartGeneralInfoText>
				Сумма заказа: <CartPriceStyled>{price}</CartPriceStyled>
			</CartGeneralInfoText>
		</CartGeneralInfoWrapper>
	);
};

export default CartGeneralInfo;

function getPizzaQuantity(userCart: UserCart[]) {
	let quantity = 0;

	userCart.forEach((item) => {
		quantity += item.quantity;
	});

	return quantity;
}

function getCartPrice(userCart: UserCart[]) {
	let price = 0;

	userCart.forEach((item) => {
		price += Math.floor(item.quantity * item.price);
	});

	return price;
}
