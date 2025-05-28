import {
	StyledAlignItemsSpan,
	StyledCartButton,
	StyledCartLink,
	StyledDescriptionLogo,
	StyledDividerItemsSpan,
	StyledHeader,
	StyledHeaderLinkWrapper,
	StyledTextLogo,
	StyledTextLogoWrapper,
} from './Header.styled';
import AppLogo from '@assets/icons/logo.svg';
import ShoppingCart from '@assets/icons/shopping-cart.svg';
import { useLocation } from 'react-router';

import { useAppSelector } from '@app/hooks';
import { selectUserCartList } from '@app/slices/userCartSlice';

export const AppHeader = () => {
	const location = useLocation();
	const userCart = useAppSelector(selectUserCartList);

	const orderPrice = userCart.reduce((sum, item) => sum + item.quantity * item.price, 0);
	const goodsQuntity = userCart.reduce((sum, item) => sum + item.quantity, 0);

	return (
		<StyledHeader>
			<StyledHeaderLinkWrapper to='/'>
				<AppLogo />
				<StyledTextLogoWrapper>
					<StyledTextLogo>React pizza</StyledTextLogo>
					<StyledDescriptionLogo>самая вкусная пицца во вселенной</StyledDescriptionLogo>
				</StyledTextLogoWrapper>
			</StyledHeaderLinkWrapper>

			{!location.pathname.includes('cart') && (
				<StyledCartLink to='/cart'>
					<StyledCartButton $size='md'>
						<StyledDividerItemsSpan>{orderPrice} ₽</StyledDividerItemsSpan>
						<StyledAlignItemsSpan>
							<ShoppingCart /> {goodsQuntity}
						</StyledAlignItemsSpan>
					</StyledCartButton>
				</StyledCartLink>
			)}
		</StyledHeader>
	);
};
