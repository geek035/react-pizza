import {
	StyledCanIcon,
	StyledCartHeader,
	StyledCartTitle,
	StyledCartToolButton,
	StyledShoppingCartIcon,
} from './CartPageTitle.styled';
import { UserCart } from '@api/CartService';

export type CartPageTitleProps = {
	onClear: () => void;
};

export const CartPageTitle = ({ onClear }: CartPageTitleProps) => {
	return (
		<StyledCartTitle>
			<StyledCartHeader>
				<StyledShoppingCartIcon /> Корзина
			</StyledCartHeader>
			<StyledCartToolButton onClick={onClear}>
				<StyledCanIcon /> Очистить корзину
			</StyledCartToolButton>
		</StyledCartTitle>
	);
};
