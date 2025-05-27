import { useEffect, useState } from 'react';

import { FILTER_ALL_ID, FILTER_ALL_VALUE } from '@app/slices/pizzaProductsSlice/utils';

import { AppFilterGroup } from '@components/ui/AppFilterGroup';

import { getPizzaTypesPicklist } from '@api/PizzaService';
import { Picklist } from '@api/models';

type HomeFilterToolProps = {
	filter: Picklist;
	onFilterChange: (value: Picklist) => void;
};

export const HomeFilterTool = ({ filter, onFilterChange }: HomeFilterToolProps) => {
	const [pizzaTypes, setPizzaTypes] = useState<Picklist[]>([]);

	useEffect(() => {
		const fetchPizzaTypes = async () => {
			const types = await getPizzaTypesPicklist();
			setPizzaTypes(types);
		};

		fetchPizzaTypes();
	}, []);

	const filtersValues = [
		{ id: FILTER_ALL_ID, value: FILTER_ALL_VALUE, name: 'Все' },
		...pizzaTypes,
	];

	return (
		<AppFilterGroup
			onChange={(value) => onFilterChange(value)}
			filters={filtersValues}
			activeIndex={filtersValues.findIndex((item) => item.value === filter.value)}
		></AppFilterGroup>
	);
};
