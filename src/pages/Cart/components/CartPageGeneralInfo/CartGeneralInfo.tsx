import {
	StyledCartGeneralInfoText,
	StyledCartGeneralInfoWrapper,
	StyledCartPriceStyled,
	StyledCartQuantityStyled,
} from './CartGeneralInfo.styled';

import UserCart from '@utils/interfaces/user-cart.interface';

export type CartGeneralInfoProps = {
	userCart: UserCart[];
};

export const CartGeneralInfo = ({ userCart }: CartGeneralInfoProps) => {
	const quantity = getPizzaQuantity(userCart);
	const price = getCartPrice(userCart);

	return (
		<StyledCartGeneralInfoWrapper>
			<StyledCartGeneralInfoText>
				Всего пицц: <StyledCartQuantityStyled>{quantity}</StyledCartQuantityStyled>
			</StyledCartGeneralInfoText>
			<StyledCartGeneralInfoText>
				Сумма заказа: <StyledCartPriceStyled>{price}</StyledCartPriceStyled>
			</StyledCartGeneralInfoText>
		</StyledCartGeneralInfoWrapper>
	);
};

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
