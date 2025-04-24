import HomeToolbar from './components/HomePageToolbar/HomeToolbar';
import PizzaMenu from './components/PizzaMenu/PizzaMenu';
import styled from 'styled-components';

const HomeWrapper = styled.main``;

const Home = () => {
	const filterValue = 'Все';

	return (
		<HomeWrapper>
			<HomeToolbar />

			<PizzaMenu filterValue={filterValue} />
		</HomeWrapper>
	);
};

export default Home;
