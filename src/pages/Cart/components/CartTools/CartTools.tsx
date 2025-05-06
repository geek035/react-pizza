import { StyledBackButtonText, StyledCartToolWrapper } from './CartTools.styled';
import PathIcon from '@assets/icons/path-icon.svg';
import { Link } from 'react-router';

import { AppButton } from '@components/ui/AppButton';

import UserCart from '@utils/interfaces/user-cart.interface';

export type CartToolsProps = {
	userCart: UserCart[];
};

export const CartTools = ({ userCart }: CartToolsProps) => {
	return (
		<StyledCartToolWrapper>
			<Link to='/'>
				<AppButton $variant='muted'>
					<StyledBackButtonText>
						<PathIcon /> Вернуться назад
					</StyledBackButtonText>
				</AppButton>
			</Link>
			<AppButton>Оплатить сейчас</AppButton>
		</StyledCartToolWrapper>
	);
};
