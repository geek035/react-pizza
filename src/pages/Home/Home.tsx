import { StyledHomeWrapper } from './Home.styled';
import { HomeToolbar, PizzaMenu } from './components';

export const Home = () => {
	const filterValue = 'Все';

	return (
		<StyledHomeWrapper>
			<HomeToolbar />

			<PizzaMenu filterValue={filterValue} />
		</StyledHomeWrapper>
	);
};
