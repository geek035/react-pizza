import { PizzaCard } from '../PizzaCard';
import { StyledPizzaMenuList, StyledWrapper } from './PizzaMenu.styled';
import { useEffect } from 'react';

import { useAppDispatch, useAppSelector } from '@app/hooks';

import { ToolbarParameters, usePizzaAttributes } from '@pages/Home/hooks';

import { AppSpinner } from '@components/ui/AppSpinner';

import { selectFilteredAndSortedPizzas, useGetPizzaProductsQuery } from '@api/pizzaProduct';

type PizzaMenuProps = {
	toolbarParameters: ToolbarParameters;
};

export const PizzaMenu = ({ toolbarParameters }: PizzaMenuProps) => {
	const [doughList, sizesList] = usePizzaAttributes();
	const { isFetching } = useGetPizzaProductsQuery();
	const filteredProducts = useAppSelector((state) =>
		selectFilteredAndSortedPizzas(state, toolbarParameters)
	);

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

			<AppSpinner $show={isFetching} />
		</StyledWrapper>
	);
};
