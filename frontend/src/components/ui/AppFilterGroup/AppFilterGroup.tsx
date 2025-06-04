import { AppFilterButton } from './AppFilterButton';
import { StyledFilterGroup } from './AppFilterGroup.styled';

import { PicklistItem } from '@api/picklist';

type AppFilterGroupProps = {
	filters: PicklistItem[];
	activeIndex: number;
	onChange: (value: PicklistItem) => void;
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
