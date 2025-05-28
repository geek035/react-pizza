import { StyledBackButtonText, StyledCartToolWrapper } from './CartTools.styled';
import PathIcon from '@assets/icons/path-icon.svg';
import { Link } from 'react-router';

import { useAppDispatch } from '@app/hooks';
import { payUserCartAsync } from '@app/slices/userCartSlice';

import { AppButton } from '@components/ui/AppButton';

export const CartTools = () => {
	const dispatch = useAppDispatch();

	return (
		<StyledCartToolWrapper>
			<Link to='/'>
				<AppButton $variant='muted'>
					<StyledBackButtonText>
						<PathIcon /> Вернуться назад
					</StyledBackButtonText>
				</AppButton>
			</Link>
			<AppButton onClick={() => dispatch(payUserCartAsync({ userCart: [], userId: -1 }))}>
				Оплатить сейчас
			</AppButton>
		</StyledCartToolWrapper>
	);
};
