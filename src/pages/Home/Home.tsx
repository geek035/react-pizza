import { HomeStyled } from './Home.styled';
import { HomeToolbar, PizzaMenu } from './components';
import { updateAsync } from './pizzaProductsSlice';
import { useEffect } from 'react';

import { useAppDispatch } from '@app/hooks';

export const Home = () => {
	const dispatch = useAppDispatch();

	useEffect(() => {
		dispatch(updateAsync());
	}, []);

	return (
		<HomeStyled>
			<HomeToolbar />
			<PizzaMenu />
		</HomeStyled>
	);
};
