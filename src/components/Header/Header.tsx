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
import { useCartContext } from '@context/CartContext/CartContext';
import { useLocation } from 'react-router';

export const AppHeader = () => {
	const location = useLocation();
	const userCart = useCartContext();

	const orderPrice = userCart.list.reduce((sum, item) => sum + item.quantity * item.price, 0);
	const goodsQuntity = userCart.list.reduce((sum, item) => sum + item.quantity, 0);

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
