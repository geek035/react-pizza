import { PizzaCard } from '../PizzaCard';
import { StyledPizzaMenuList, StyledWrapper } from './PizzaMenu.styled';
import { useEffect } from 'react';

import { useAppDispatch, useAppSelector } from '@app/hooks';

import { usePizzaAttributes } from '@pages/Home/hooks';
import {
	selectFilteredProductsList,
	selectProductsListStatus,
	updateAsync,
} from '@pages/Home/pizzaProductsSlice';

import { AppSpinner } from '@components/ui/AppSpinner';

export const PizzaMenu = () => {
	const filteredProducts = useAppSelector(selectFilteredProductsList);
	const [doughList, sizesList] = usePizzaAttributes();
	const status = useAppSelector(selectProductsListStatus);
	const dispatch = useAppDispatch();

	useEffect(() => {
		if (status === 'idle') {
			dispatch(updateAsync());
		}
		console.log(status);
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
