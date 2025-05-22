import { PizzaProductsProvider } from '../../context/PzzaProductsContext';
import { HomeStyled } from './Home.styled';
import { HomeToolbar, PizzaMenu } from './components';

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
