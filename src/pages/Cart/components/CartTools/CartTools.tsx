import PathIcon from '@assets/icons/path-icon.svg';
import { Link } from 'react-router';
import styled from 'styled-components';

import AppButton from '@components/ui/AppButton/AppButton';

import UserCart from '@utils/interfaces/user-cart.interface';

type CartToolsProps = {
	userCart: UserCart[];
};

const CartToolWrapper = styled.div`
	display: flex;
	align-items: center;
	justify-content: space-between;
`;

const BackButtonText = styled.span`
	display: flex;
	align-items: center;
	gap: 8px;
`;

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
