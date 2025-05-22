import { AppFilterButton } from './AppFilterButton';
import { StyledFilterGroup } from './AppFilterGroup.styled';

import { Picklist } from '@api/models';

type AppFilterGroupProps = {
	filters: Picklist[];
	activeIndex: number;
	onChange: (value: Picklist) => void;
};

export const AppFilterGroup = ({ filters, activeIndex, onChange }: AppFilterGroupProps) => {
	return (
		<StyledFilterGroup>
			{filters.map((filter, index) => (
				<li key={filter.id}>
					<AppFilterButton onClick={() => onChange(filter)} $active={index === activeIndex}>
						{filter.name}
					</AppFilterButton>
				</li>
			))}
		</StyledFilterGroup>
	);
};
