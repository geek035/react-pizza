import { HomeStyled } from './Home.styled';
import { HomeToolbar, PizzaMenu } from './components';
import { PizzaProductsProvider } from '@context/PzzaProductsContext/PizzaProductsContext';

export const Home = () => {
	return (
		<PizzaProductsProvider>
			<HomeStyled>
				<HomeToolbar />
				<PizzaMenu />
			</HomeStyled>
		</PizzaProductsProvider>
	);
};
