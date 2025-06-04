import {
	StyledCartGeneralInfoText,
	StyledCartGeneralInfoWrapper,
	StyledCartPriceStyled,
	StyledCartQuantityStyled,
} from './CartGeneralInfo.styled';

import { UserCartItem } from '@api/userCart';

export type CartGeneralInfoProps = {
	userCart: UserCartItem[];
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

function getPizzaQuantity(userCart: UserCartItem[]) {
	return userCart.reduce((sum, item) => sum + item.quantity, 0);
}

function getCartPrice(userCart: UserCartItem[]) {
	return userCart.reduce((sum, item) => sum + Math.floor(item.quantity * item.price), 0);
}
