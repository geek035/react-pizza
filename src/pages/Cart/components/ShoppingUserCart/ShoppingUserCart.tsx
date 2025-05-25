import { CartItem } from '../CartItem';
import { CartGeneralInfo } from '../CartPageGeneralInfo';
import { CartPageTitle } from '../CartPageTitle';
import { CartTools } from '../CartTools';
import { StyledShoppingCartList, StyledShoppingCartWrapper } from './ShoppingUserCart.styled';

import { useAppSelector } from '@app/hooks';
import { selectUserCartList, selectUserCartStatus } from '@app/slices/userCartSlice';

import { AppSpinner } from '@components/ui/AppSpinner';

export const ShoppingUserCart = () => {
	const userCart = useAppSelector(selectUserCartList);
	const status = useAppSelector(selectUserCartStatus);

	return (
		<StyledShoppingCartWrapper>
			<CartPageTitle />
			<StyledShoppingCartList>
				{userCart.map((item, index) => (
					<CartItem key={index} pizzaProduct={item} />
				))}
			</StyledShoppingCartList>
			<CartGeneralInfo userCart={userCart} />
			<CartTools />
			<AppSpinner
				$show={
					status.add === 'loading' ||
					status.get === 'loading' ||
					status.clear === 'loading' ||
					status.pay === 'loading'
				}
			/>
		</StyledShoppingCartWrapper>
	);
};
