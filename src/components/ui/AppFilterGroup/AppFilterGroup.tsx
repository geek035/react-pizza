import AppFilterButton from './FilterButton/AppFilterButton';
import { StyledFilterGroup } from './filter-group.styles';

type AppFilterGroupProps = React.HTMLProps<HTMLUListElement> & {
	filters: string[];
	activeIndex: number;
};

const AppFilterGroup = ({ filters, activeIndex, ...defaultProps }: AppFilterGroupProps) => {
	return (
		<StyledFilterGroup {...defaultProps}>
			{filters.map((filter, index) => (
				<li key={filter}>
					<AppFilterButton $active={index === activeIndex}>{filter}</AppFilterButton>
				</li>
			))}
		</StyledFilterGroup>
	);
};

export default AppFilterGroup;
