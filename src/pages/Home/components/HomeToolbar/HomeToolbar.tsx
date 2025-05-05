import { PizzaSortingTool } from '../PizzaSortingTool';
import { PizzaTypeFilter } from '../PizzaTypeFilter';
import { StyledToolbar } from './HomeToolbar.styled';

const sortingItems = ['популярности', 'по цене', 'по алфавиту'];

export const HomeToolbar = () => {
	return (
		<StyledToolbar>
			<PizzaTypeFilter />
			<PizzaSortingTool open={true} items={sortingItems} />
		</StyledToolbar>
	);
};
