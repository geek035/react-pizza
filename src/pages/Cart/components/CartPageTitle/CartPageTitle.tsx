import {
	StyledCanIcon,
	StyledCartHeader,
	StyledCartTitle,
	StyledCartToolButton,
	StyledShoppingCartIcon,
} from './CartPageTitle.styled';

import { useAppDispatch } from '@app/hooks';
import { clearUserCartAsync } from '@app/slices/userCartSlice';

export const CartPageTitle = () => {
	const dispath = useAppDispatch();

	return (
		<StyledCartTitle>
			<StyledCartHeader>
				<StyledShoppingCartIcon /> Корзина
			</StyledCartHeader>
			<StyledCartToolButton onClick={() => dispath(clearUserCartAsync({}))}>
				<StyledCanIcon /> Очистить корзину
			</StyledCartToolButton>
		</StyledCartTitle>
	);
};
