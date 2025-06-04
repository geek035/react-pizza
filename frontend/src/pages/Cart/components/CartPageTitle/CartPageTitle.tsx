import {
	StyledCanIcon,
	StyledCartHeader,
	StyledCartTitle,
	StyledCartToolButton,
	StyledShoppingCartIcon,
} from './CartPageTitle.styled';

import { USER_ID, useClearUserCartMutation } from '@api/userCart';

export const CartPageTitle = () => {
	const [clearUserCart] = useClearUserCartMutation();

	return (
		<StyledCartTitle>
			<StyledCartHeader>
				<StyledShoppingCartIcon /> Корзина
			</StyledCartHeader>
			<StyledCartToolButton onClick={() => clearUserCart({ userId: USER_ID })}>
				<StyledCanIcon /> Очистить корзину
			</StyledCartToolButton>
		</StyledCartTitle>
	);
};
