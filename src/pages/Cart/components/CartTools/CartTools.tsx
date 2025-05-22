import { useCartContext } from '../../../../context/CartContext';
import { StyledBackButtonText, StyledCartToolWrapper } from './CartTools.styled';
import PathIcon from '@assets/icons/path-icon.svg';
import { Link } from 'react-router';

import { AppButton } from '@components/ui/AppButton';

export const CartTools = () => {
	const cart = useCartContext();

	return (
		<StyledCartToolWrapper>
			<Link to='/'>
				<AppButton $variant='muted'>
					<StyledBackButtonText>
						<PathIcon /> Вернуться назад
					</StyledBackButtonText>
				</AppButton>
			</Link>
			<AppButton onClick={() => cart.payForUserCart({ userCart: cart.list, userId: 1 })}>
				Оплатить сейчас
			</AppButton>
		</StyledCartToolWrapper>
	);
};
