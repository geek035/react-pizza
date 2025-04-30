import {
	StyledInfoHeader,
	StyledInfoImage,
	StyledInfoText,
	StyledInfoWrapper,
} from './empty-user-cart.styles';
import ShoppingCartImg from '@assets/images/shopping-cart.png';
import { Link } from 'react-router';

import AppButton from '@components/ui/AppButton/AppButton';

const EmptyUserCart = () => {
	return (
		<StyledInfoWrapper>
			<StyledInfoHeader>Корзина пустая 😕</StyledInfoHeader>
			<StyledInfoText>
				Вероятней всего, вы не заказывали ещё пиццу. <br /> Для того, чтобы заказать пиццу, перейди
				на главную страницу.
			</StyledInfoText>
			<StyledInfoImage src={ShoppingCartImg} alt='Пустая корзина ' />
			<Link to='/'>
				<AppButton $variant='accent'>Вернуться назад</AppButton>
			</Link>
		</StyledInfoWrapper>
	);
};

export default EmptyUserCart;
