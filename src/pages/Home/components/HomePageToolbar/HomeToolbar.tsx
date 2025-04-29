import PizzaSortingTool from './PizzaSortingTool';
import PizzaTypeFilter from './PizzaTypeFilter';
import { Toolbar } from './home-toolbar.styles';

const sortingItems = ['популярности', 'по цене', 'по алфавиту'];

const HomeToolbar = () => {
	return (
		<Toolbar>
			<PizzaTypeFilter />
			<PizzaSortingTool open={true} items={sortingItems} />
		</Toolbar>
	);
};

export default HomeToolbar;
