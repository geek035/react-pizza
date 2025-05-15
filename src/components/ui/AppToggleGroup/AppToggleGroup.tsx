import { AppToggleButton } from './AppToggleButton';
import { StyledToggleGroup, StyledToggleGroupRow } from './AppToggleGroup.styled';
import { Picklist } from '@api/models';
import React from 'react';

type AppToggleGroupItems = {
	name: string;
	value: number;
};

export type AppToggleGroupProps<T extends AppToggleGroupItems = Picklist> = {
	active: T | number;
	availableItems: T[] | number[];
	items: T[];
	onChange: (e: React.MouseEvent<HTMLButtonElement>, value: unknown) => void;
};

export const AppToggleGroup = ({
	active,
	items,
	availableItems,
	onChange,
}: AppToggleGroupProps) => {
	return (
		<StyledToggleGroup>
			{items.map((item) => (
				<StyledToggleGroupRow key={item.id}>
					<AppToggleButton
						item={item}
						$active={item.value === active}
						$disabled={
							!Boolean(
								availableItems.find((availableItem) =>
									typeof availableItem === 'number'
										? availableItem === item.value
										: availableItem.value === item.value
								)
							)
						}
					>
						{item.name}
					</AppToggleButton>
				</StyledToggleGroupRow>
			))}
		</StyledToggleGroup>
	);
};
