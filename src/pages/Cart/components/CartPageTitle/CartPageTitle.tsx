import {
	StyledCanIcon,
	StyledCartHeader,
	StyledCartTitle,
	StyledCartToolButton,
	StyledShoppingCartIcon,
} from './CartPageTitle.styled';

import UserCart from '@utils/interfaces/user-cart.interface';

export type CartPageTitleProps = {
	userCart: UserCart[];
};

export const CartPageTitle = ({ userCart }: CartPageTitleProps) => {
	return (
		<StyledCartTitle>
			<StyledCartHeader>
				<StyledShoppingCartIcon /> Корзина
			</StyledCartHeader>
			<StyledCartToolButton>
				<StyledCanIcon /> Очистить корзину
			</StyledCartToolButton>
		</StyledCartTitle>
	);
};
