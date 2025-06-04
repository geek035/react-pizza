import {
	StyledInfoHeader,
	StyledInfoImage,
	StyledInfoText,
	StyledInfoWrapper,
} from './EmptyUserCart.styled';
import { Link } from 'react-router';

import { AppButton } from '@components/ui/AppButton';

export const EmptyUserCart = () => {
	return (
		<StyledInfoWrapper>
			<StyledInfoHeader>Корзина пустая 😕</StyledInfoHeader>
			<StyledInfoText>
				Вероятней всего, вы не заказывали ещё пиццу. <br /> Для того, чтобы заказать пиццу, перейди
				на главную страницу.
			</StyledInfoText>
			<StyledInfoImage src={`/api/static/images/shopping-cart.png`} alt='Пустая корзина ' />
			<Link to='/'>
				<AppButton $variant='accent'>Вернуться назад</AppButton>
			</Link>
		</StyledInfoWrapper>
	);
};
