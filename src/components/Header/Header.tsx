import {
	AlignItemsSpan,
	CartButton,
	CartLink,
	DescriptionLogo,
	Header,
	TextLogo,
	TextLogoWrapper,
} from './header.styles';
import AppLogo from '@assets/icons/logo.svg';
import ShoppingCart from '@assets/icons/shopping-cart.svg';
import { useLocation } from 'react-router';

type HeaderProps = {
	orderPrice: number;
	goodsQuntity: number;
};

const AppHeader = ({ goodsQuntity, orderPrice }: HeaderProps) => {
	const location = useLocation();

	return (
		<Header>
			<AppLogo />
			<TextLogoWrapper>
				<TextLogo>React pizza</TextLogo>
				<DescriptionLogo>самая вкусная пицца во вселенной</DescriptionLogo>
			</TextLogoWrapper>

			{!location.pathname.includes('cart') && (
				<CartLink to='/cart'>
					<CartButton>
						<span>{orderPrice} ₽</span>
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
