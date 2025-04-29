import AppFilterButton from './FilterButton/AppFilterButton';
import { StyledFilterGroup } from './filter-group.styles';

type AppFilterGroupProps = React.HTMLProps<HTMLUListElement> & {
	filters: string[];
	activeIndex: number;
};

const AppFilterGroup = ({ filters, activeIndex, ...defaultProps }: AppFilterGroupProps) => {
	const filtersButtons = filters.map((filter, index) => (
		<li>
			<AppFilterButton $active={index === activeIndex}>{filter}</AppFilterButton>
		</li>
	));

	return <StyledFilterGroup {...defaultProps}>{filtersButtons}</StyledFilterGroup>;
};

export default AppFilterGroup;
