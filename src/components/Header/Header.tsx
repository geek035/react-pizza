import {
	AlignItemsSpan,
	CartButton,
	CartLink,
	DescriptionLogo,
	DividerItemsSpan,
	Header,
	HeaderLinkWrapper,
	TextLogo,
	TextLogoWrapper,
} from './header.styles';
import AppLogo from '@assets/icons/logo.svg';
import ShoppingCart from '@assets/icons/shopping-cart.svg';
import { Link, useLocation } from 'react-router';

type HeaderProps = {
	orderPrice: number;
	goodsQuntity: number;
};

const AppHeader = ({ goodsQuntity, orderPrice }: HeaderProps) => {
	const location = useLocation();

	return (
		<Header>
			<HeaderLinkWrapper to='/'>
				<AppLogo />
				<TextLogoWrapper>
					<TextLogo>React pizza</TextLogo>
					<DescriptionLogo>самая вкусная пицца во вселенной</DescriptionLogo>
				</TextLogoWrapper>
			</HeaderLinkWrapper>

			{!location.pathname.includes('cart') && (
				<CartLink to='/cart'>
					<CartButton $size='md'>
						<DividerItemsSpan>{orderPrice} ₽</DividerItemsSpan>
						{/* <AppVerticalDider /> */}
						<AlignItemsSpan>
							<ShoppingCart /> {goodsQuntity}
						</AlignItemsSpan>
					</CartButton>
				</CartLink>
			)}
		</Header>
	);
};

export default AppHeader;
