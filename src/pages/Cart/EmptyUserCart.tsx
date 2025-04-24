import ShoppingCartImg from '@assets/shopping-cart.png';
import styled from 'styled-components';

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
	heigh: 255px;
	object-fit: cover;

	margin-top: 47px;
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
		</InfoWrapper>
	);
};

export default EmptyUserCart;
