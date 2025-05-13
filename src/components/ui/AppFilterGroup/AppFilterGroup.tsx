import { AppFilterButton } from './AppFilterButton';
import { StyledFilterGroup } from './AppFilterGroup.styled';
import { Picklist } from '@api/models';

type AppFilterGroupProps = {
	filters: Picklist[];
	activeIndex: number;
	onChange: (value: number, index: number) => void;
};

export const AppFilterGroup = ({ filters, activeIndex, onChange }: AppFilterGroupProps) => {
	function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
		const target = e.currentTarget;
		onChange(Number(target.dataset.value), Number(target.dataset.index));
	}

	return (
		<StyledFilterGroup>
			{filters.map((filter, index) => (
				<li key={filter.id}>
					<AppFilterButton
						data-index={index}
						data-value={filter.value}
						onClick={handleClick}
						$active={index === activeIndex}
					>
						{filter.name}
					</AppFilterButton>
				</li>
			))}
		</StyledFilterGroup>
	);
};
