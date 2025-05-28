import {
	StyledCartGeneralInfoText,
	StyledCartGeneralInfoWrapper,
	StyledCartPriceStyled,
	StyledCartQuantityStyled,
} from './CartGeneralInfo.styled';

import { UserCart } from '@api/CartService';

export type CartGeneralInfoProps = {
	userCart: UserCart[];
};

export const CartGeneralInfo = ({ userCart }: CartGeneralInfoProps) => {
	return (
		<StyledCartGeneralInfoWrapper>
			<StyledCartGeneralInfoText>
				Всего пицц:
				<StyledCartQuantityStyled> {getPizzaQuantity(userCart)}</StyledCartQuantityStyled>
			</StyledCartGeneralInfoText>
			<StyledCartGeneralInfoText>
				Сумма заказа: <StyledCartPriceStyled>{getCartPrice(userCart)}</StyledCartPriceStyled>
			</StyledCartGeneralInfoText>
		</StyledCartGeneralInfoWrapper>
	);
};

function getPizzaQuantity(userCart: UserCart[]) {
	return userCart.reduce((sum, item) => sum + item.quantity, 0);
}

function getCartPrice(userCart: UserCart[]) {
	return userCart.reduce((sum, item) => sum + Math.floor(item.quantity * item.price), 0);
}
