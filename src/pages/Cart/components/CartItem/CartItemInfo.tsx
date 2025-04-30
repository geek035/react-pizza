import {
	StyledCartItemInfoDescription,
	StyledCartItemInfoImage,
	StyledCartItemInfoText,
	StyledCartItemInfoTitle,
	StyledCartItemInfoWrapper,
} from './cart-item-info.styles';

import UserCart from '@utils/interfaces/user-cart.interface';

type CartItemInfoProps = {
	pizzaProduct: UserCart;
};

const CartItemInfo = ({ pizzaProduct }: CartItemInfoProps) => {
	return (
		<StyledCartItemInfoWrapper>
			<StyledCartItemInfoImage src={pizzaProduct.image} alt={pizzaProduct.name} />
			<StyledCartItemInfoText>
				<StyledCartItemInfoTitle>{pizzaProduct.name}</StyledCartItemInfoTitle>
				<StyledCartItemInfoDescription>
					{pizzaProduct.dough.name}, {pizzaProduct.size.name}
				</StyledCartItemInfoDescription>
			</StyledCartItemInfoText>
		</StyledCartItemInfoWrapper>
	);
};

export default CartItemInfo;
