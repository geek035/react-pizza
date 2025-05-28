import {
	StyledCartItemInfoDescription,
	StyledCartItemInfoImage,
	StyledCartItemInfoText,
	StyledCartItemInfoTitle,
	StyledCartItemInfoWrapper,
} from './CartItemInfo.styled';

import { UserCart } from '@api/CartService';

export type CartItemInfoProps = {
	pizzaProduct: UserCart;
};

export const CartItemInfo = ({ pizzaProduct }: CartItemInfoProps) => {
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
