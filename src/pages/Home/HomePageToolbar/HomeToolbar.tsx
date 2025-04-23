import PizzaSortingTool from './PizzaSortingTool';
import PizzaTypeFilter from './PizzaTypeFilter';
import styled from 'styled-components';

const Toolbar = styled.div`
	display: flex;
	align-items: center;
	justify-content: space-between;
	row-gap: 16px;
	flex-wrap: wrap;

	width: 100%;
`;

const StyledPizzaSortingTool = styled(PizzaSortingTool)``;

const HomeToolbar = () => {
	const sortingItems = ['популярности', 'по цене', 'по алфавиту'];

	return (
		<Toolbar>
			<PizzaTypeFilter />
			<StyledPizzaSortingTool open={true} items={sortingItems} />
		</Toolbar>
	);
};

export default HomeToolbar;
