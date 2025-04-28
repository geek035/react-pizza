import AppLogo from '@assets/icons/logo.svg';
import ShoppingCart from '@assets/icons/shopping-cart.svg';
import { Link, useLocation } from 'react-router';
import styled from 'styled-components';

import AppButton from '@components/ui/AppButton/AppButton';
import AppVerticalDider from '@components/ui/AppVerticalDivider';

import screenBreackpoints from '@utils/styles/screnn-sizes';

type HeaderProps = {
	orderPrice: number;
	goodsQuntity: number;
};

const Header = styled.header`
	display: flex;
	align-items: center;
	gap: 17px;
`;
const TextLogoWrapper = styled.div`
	display: none;

	@media screen and (min-width: ${screenBreackpoints.sm}) {
		display: flex;
		flex-direction: column;
	}
`;
const TextLogo = styled.p`
	font-size: 24px;
	font-weight: 800;
	text-transform: uppercase;
`;
const DescriptionLogo = styled.p`
	color: ${({ theme }) => theme.solidColors.grey};
	text-transform: lowercase;
`;

const CartLink = styled(Link)`
	margin-left: auto;
`;

const CartButton = styled(AppButton)`
	gap: 13px;
`;

const AlignItemsSpan = styled.span`
	display: flex;
	gap: 8px;
	align-items: center;
`;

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
						<AppVerticalDider />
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
