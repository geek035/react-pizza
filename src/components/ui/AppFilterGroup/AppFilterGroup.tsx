import { AppFilterButton } from './AppFilterButton';
import { StyledFilterGroup } from './AppFilterGroup.styled';

type AppFilterGroupProps = React.HTMLProps<HTMLUListElement> & {
	filters: string[];
	activeIndex: number;
};

export const AppFilterGroup = ({ filters, activeIndex, ...defaultProps }: AppFilterGroupProps) => {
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