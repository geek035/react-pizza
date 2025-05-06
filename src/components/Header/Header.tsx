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

type HeaderProps = {
	orderPrice: number;
	goodsQuntity: number;
};

export const AppHeader = ({ goodsQuntity, orderPrice }: HeaderProps) => {
	const location = useLocation();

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
						{/* <AppVerticalDider /> */}
						<StyledAlignItemsSpan>
							<ShoppingCart /> {goodsQuntity}
						</StyledAlignItemsSpan>
					</StyledCartButton>
				</StyledCartLink>
			)}
		</StyledHeader>
	);
};
