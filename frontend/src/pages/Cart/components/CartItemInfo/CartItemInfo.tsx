import {
	StyledCartItemInfoDescription,
	StyledCartItemInfoImage,
	StyledCartItemInfoText,
	StyledCartItemInfoTitle,
	StyledCartItemInfoWrapper,
} from './CartItemInfo.styled';

import { UserCartItem } from '@api/userCart';

export type CartItemInfoProps = {
	pizzaProduct: UserCartItem;
};

export const CartItemInfo = ({ pizzaProduct }: CartItemInfoProps) => {
	return (
		<StyledCartItemInfoWrapper>
			<StyledCartItemInfoImage
				src={`/api/static/images/${pizzaProduct.image}`}
				alt={pizzaProduct.name}
			/>
			<StyledCartItemInfoText>
				<StyledCartItemInfoTitle>{pizzaProduct.name}</StyledCartItemInfoTitle>
				<StyledCartItemInfoDescription>
					{pizzaProduct.dough.name}, {pizzaProduct.size.name}
				</StyledCartItemInfoDescription>
			</StyledCartItemInfoText>
		</StyledCartItemInfoWrapper>
	);
};
