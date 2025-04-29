import {
	CartHeader,
	CartTitle,
	CartToolButton,
	StyledCanIcon,
	StyledShoppingCartIcon,
} from './cart-page-title.styles';

import UserCart from '@utils/interfaces/user-cart.interface';

type CartPageTitleProps = {
	userCart: UserCart[];
};

const CartPageTitle = ({ userCart }: CartPageTitleProps) => {
	return (
		<CartTitle>
			<CartHeader>
				<StyledShoppingCartIcon /> Корзина
			</CartHeader>
			<CartToolButton>
				<StyledCanIcon /> Очистить корзину
			</CartToolButton>
		</CartTitle>
	);
};

export default CartPageTitle;
