import {
	CartGeneralInfoText,
	CartGeneralInfoWrapper,
	CartPriceStyled,
	CartQuantityStyled,
} from './cart-general-info.styles';

import UserCart from '@utils/interfaces/user-cart.interface';

type CartGeneralInfoProps = {
	userCart: UserCart[];
};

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
