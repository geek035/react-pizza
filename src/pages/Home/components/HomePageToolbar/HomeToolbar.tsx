import PizzaSortingTool from './PizzaSortingTool';
import PizzaTypeFilter from './PizzaTypeFilter';
import { StyledToolbar } from './home-toolbar.styles';

const sortingItems = ['популярности', 'по цене', 'по алфавиту'];

const HomeToolbar = () => {
	return (
		<StyledToolbar>
			<PizzaTypeFilter />
			<PizzaSortingTool open={true} items={sortingItems} />
		</StyledToolbar>
	);
};

export default HomeToolbar;
