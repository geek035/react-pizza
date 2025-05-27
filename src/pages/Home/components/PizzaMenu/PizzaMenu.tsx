import { PizzaCard } from '../PizzaCard';
import { StyledPizzaMenuList, StyledWrapper } from './PizzaMenu.styled';
import { useEffect } from 'react';

import { useAppDispatch, useAppSelector } from '@app/hooks';
import {
	selectFilteredProductsList,
	selectProductsListStatus,
	updatePizzaProductsAsync,
} from '@app/slices/pizzaProductsSlice';

import { usePizzaAttributes } from '@pages/Home/hooks';

import { AppSpinner } from '@components/ui/AppSpinner';

export const PizzaMenu = () => {
	const filteredProducts = useAppSelector(selectFilteredProductsList);
	const [doughList, sizesList] = usePizzaAttributes();
	const status = useAppSelector(selectProductsListStatus);
	const dispatch = useAppDispatch();

	useEffect(() => {
		if (status === 'idle') {
			dispatch(updatePizzaProductsAsync());
		}
	}, [dispatch, status]);

	return (
		<StyledWrapper>
			<StyledPizzaMenuList>
				{filteredProducts.map((pizza) => (
					<li key={pizza.id}>
						<PizzaCard
							key={pizza.id}
							pizzaProduct={pizza}
							doughList={doughList}
							sizesList={sizesList}
						/>
					</li>
				))}
			</StyledPizzaMenuList>

			<AppSpinner $show={status === 'loading'} />
		</StyledWrapper>
	);
};
