import ShoppingCartImg from '@assets/images/shopping-cart.png';
import { Link } from 'react-router';
import styled from 'styled-components';

import AppButton from '@components/ui/AppButton/AppButton';

const InfoWrapper = styled.div`
	display: flex;
	flex-direction: column;
	align-items: center;
	max-width: 550px;
`;

const InfoHeader = styled.h2`
	font-size: 32px;
	font-weight: 700;
`;

const InfoText = styled.p`
	color: #777777;
	font-size: 18px;
	text-align: center;
	margin-top: 10px;
`;

const InfoImage = styled.img`
	width: 300px;
	height: 255px;
	object-fit: cover;

	margin-top: 47px;
	margin-bottom: 74px;
`;

const EmptyUserCart = () => {
	return (
		<InfoWrapper>
			<InfoHeader>Корзина пустая 😕</InfoHeader>
			<InfoText>
				Вероятней всего, вы не заказывали ещё пиццу. <br /> Для того, чтобы заказать пиццу, перейди
				на главную страницу.
			</InfoText>
			<InfoImage src={ShoppingCartImg} alt='Пустая корзина ' />
			<Link to='/'>
				<AppButton $variant='accent'>Вернуться назад</AppButton>
			</Link>
		</InfoWrapper>
	);
};

export default EmptyUserCart;
