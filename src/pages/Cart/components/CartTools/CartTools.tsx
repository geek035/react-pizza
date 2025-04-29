import { BackButtonText, CartToolWrapper } from './cart-tools.styles';
import PathIcon from '@assets/icons/path-icon.svg';
import { Link } from 'react-router';

import AppButton from '@components/ui/AppButton/AppButton';

import UserCart from '@utils/interfaces/user-cart.interface';

type CartToolsProps = {
	userCart: UserCart[];
};

const CartTools = ({ userCart }: CartToolsProps) => {
	return (
		<CartToolWrapper>
			<Link to='/'>
				<AppButton $variant='muted'>
					<BackButtonText>
						<PathIcon /> Вернуться назад
					</BackButtonText>
				</AppButton>
			</Link>
			<AppButton>Оплатить сейчас</AppButton>
		</CartToolWrapper>
	);
};

export default CartTools;
