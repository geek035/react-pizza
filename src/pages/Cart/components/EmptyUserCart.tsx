import { InfoHeader, InfoImage, InfoText, InfoWrapper } from './empty-user-cart.styles';
import ShoppingCartImg from '@assets/images/shopping-cart.png';
import { Link } from 'react-router';

import AppButton from '@components/ui/AppButton/AppButton';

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
