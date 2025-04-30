import {
	StyledCanIcon,
	StyledCartHeader,
	StyledCartTitle,
	StyledCartToolButton,
	StyledShoppingCartIcon,
} from './cart-page-title.styles';

import UserCart from '@utils/interfaces/user-cart.interface';

type CartPageTitleProps = {
	userCart: UserCart[];
};

const CartPageTitle = ({ userCart }: CartPageTitleProps) => {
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

export default CartPageTitle;
