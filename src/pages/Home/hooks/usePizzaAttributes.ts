import { getPizzaDoughPicklist, getPizzaSizesPicklist } from '@api/PizzaService';
import { Picklist } from '@api/models';
import { useEffect, useState } from 'react';

export const usePizzaAttributes = (): [Picklist[], Picklist[]] => {
	const [doughList, setDoughList] = useState<Picklist[]>([]);
	const [sizesList, setSizesList] = useState<Picklist[]>([]);

	useEffect(() => {
		const fetchPizzaCardPicklists = async () => {
			const [dough, sizes] = await Promise.all([getPizzaDoughPicklist(), getPizzaSizesPicklist()]);
			setDoughList(dough);
			setSizesList(sizes);
		};

		fetchPizzaCardPicklists();
	}, []);

	return [doughList, sizesList];
};
