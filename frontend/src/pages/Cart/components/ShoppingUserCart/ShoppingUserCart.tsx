import { CartItem } from '../CartItem';
import { CartGeneralInfo } from '../CartPageGeneralInfo';
import { CartPageTitle } from '../CartPageTitle';
import { CartTools } from '../CartTools';
import { StyledShoppingCartList, StyledShoppingCartWrapper } from './ShoppingUserCart.styled';

import { AppSpinner } from '@components/ui/AppSpinner';

import {
	USER_ID,
	useAddUserCartMutation,
	useClearUserCartMutation,
	useGetUserCartQuery,
} from '@api/userCart';

export const ShoppingUserCart = () => {
	const { data: userCart, isLoading: isGetting } = useGetUserCartQuery(USER_ID);
	const [, { isLoading: isAdding }] = useAddUserCartMutation();
	const [, { isLoading: isClearing }] = useClearUserCartMutation();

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
			<AppSpinner $show={isAdding || isGetting || isClearing} />
		</StyledShoppingCartWrapper>
	);
};
