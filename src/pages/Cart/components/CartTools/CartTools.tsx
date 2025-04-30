import { StyledBackButtonText, StyledCartToolWrapper } from './cart-tools.styles';
import PathIcon from '@assets/icons/path-icon.svg';
import { Link } from 'react-router';

import AppButton from '@components/ui/AppButton/AppButton';

import UserCart from '@utils/interfaces/user-cart.interface';

type CartToolsProps = {
	userCart: UserCart[];
};

const CartTools = ({ userCart }: CartToolsProps) => {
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

export default CartTools;
