import HomeToolbar from './components/HomePageToolbar';
import PizzaMenu from './components/PizzaMenu';
import styled from 'styled-components';

import screenBreackpoints from '@utils/styles/screnn-sizes';

const StyledHomeWrapper = styled.main`
	width: 100%;

	padding: 8px;

	@media screen and (min-width: ${screenBreackpoints.md}) {
		padding: 16px;
	}

	@media screen and (min-width: ${screenBreackpoints.lg}) {
		padding: 40px 67px 96px 67px;
	}
`;

const Home = () => {
	const filterValue = 'Все';

	return (
		<StyledHomeWrapper>
			<HomeToolbar />

			<PizzaMenu filterValue={filterValue} />
		</StyledHomeWrapper>
	);
};

export default Home;
