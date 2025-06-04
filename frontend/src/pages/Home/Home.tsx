import { HomeStyled } from './Home.styled';
import { HomeToolbar, PizzaMenu } from './components';
import { useToolbarParameters } from './hooks';
import { useState } from 'react';

import { FILTER_ALL_ID, FILTER_ALL_VALUE, SortingPizzasValues } from '@api/pizzaProduct';

export const Home = () => {
	const [toolbarParameters, setToolbarParameters] = useToolbarParameters();

	return (
		<HomeStyled>
			<HomeToolbar params={toolbarParameters} onChangeParameters={setToolbarParameters} />
			<PizzaMenu toolbarParameters={toolbarParameters} />
		</HomeStyled>
	);
};
