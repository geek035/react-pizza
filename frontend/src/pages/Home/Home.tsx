import { HomeStyled } from './Home.styled';
import { HomeToolbar, PizzaMenu } from './components';

export const Home = () => {
	return (
		<HomeStyled>
			<HomeToolbar />
			<PizzaMenu />
		</HomeStyled>
	);
};
