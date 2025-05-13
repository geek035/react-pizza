import { StyledHomeWrapper } from './Home.styled';
import { HomeToolbar, PizzaMenu } from './components';
import {
	FILTER_ALL_ID,
	FILTER_ALL_VALUE,
	SortingPizzasValues,
	filterPizzas,
	sortPizzas,
} from './lib';
import { PizzaMenuProduct, getPizzaMenuProducts, getPizzaTypesPicklist } from '@api/PizzaService';
import { Picklist } from '@api/models';
import { useEffect, useState } from 'react';

export const Home = () => {
	const [pizzaProducts, setPizzaProducts] = useState<PizzaMenuProduct[]>([]);
	const [pizzaTypes, setPizzaTypes] = useState<Picklist[]>([]);
	const [filterValue, setFilterValue] = useState(FILTER_ALL_VALUE);
	const [sortValue, setSortValue] = useState(SortingPizzasValues.Populariry as string);

	useEffect(() => {
		const fetchPizzaMenuItems = async () => {
			const [products, types] = await Promise.all([
				getPizzaMenuProducts(),
				getPizzaTypesPicklist(),
			]);

			setPizzaProducts(products);
			setPizzaTypes(types);
		};

		fetchPizzaMenuItems();
	}, []);

	const filterValuesList = [
		{ id: FILTER_ALL_ID, value: FILTER_ALL_VALUE, name: 'Все' },
		...pizzaTypes,
	];

	const pizzaMenu = filterPizzas(pizzaProducts, filterValue);
	sortPizzas(pizzaMenu, sortValue);

	return (
		<StyledHomeWrapper>
			<HomeToolbar
				sortValue={sortValue}
				onSortingValueChange={setSortValue}
				onFilterValueChange={setFilterValue}
				filtersValues={filterValuesList}
			/>

			<PizzaMenu
				pizzaProducts={pizzaMenu}
				filterValue={filterValuesList.find((filter) => filter.value === filterValue).name}
			/>
		</StyledHomeWrapper>
	);
};
