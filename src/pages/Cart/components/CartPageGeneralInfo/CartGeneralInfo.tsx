import {
	StyledCartGeneralInfoText,
	StyledCartGeneralInfoWrapper,
	StyledCartPriceStyled,
	StyledCartQuantityStyled,
} from './cart-general-info.styles';

import UserCart from '@utils/interfaces/user-cart.interface';

type CartGeneralInfoProps = {
	userCart: UserCart[];
};

const CartGeneralInfo = ({ userCart }: CartGeneralInfoProps) => {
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
