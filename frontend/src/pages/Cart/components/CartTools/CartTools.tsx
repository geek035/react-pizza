import { StyledBackButtonText, StyledCartToolWrapper } from './CartTools.styled';
import PathIcon from '@assets/icons/path-icon.svg';
import { Link } from 'react-router';

import { AppButton } from '@components/ui/AppButton';

import { USER_ID, useClearUserCartMutation } from '@api/userCart';

export const CartTools = () => {
	const [clearUserCart] = useClearUserCartMutation();

	return (
		<StyledCartToolWrapper>
			<Link to='/'>
				<AppButton $variant='muted'>
					<StyledBackButtonText>
						<PathIcon /> Вернуться назад
					</StyledBackButtonText>
				</AppButton>
			</Link>
			<AppButton onClick={() => clearUserCart({ userId: USER_ID })}>Оплатить сейчас</AppButton>
		</StyledCartToolWrapper>
	);
};
