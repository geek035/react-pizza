import AppFilterGroup from '@components/ui/AppFilterGroup';

const PizzaTypeFilter = () => {
	const filters = ['Все', 'Мясные', 'Вегетарианская', 'Гриль', 'Острые', 'Закрытые'];
	return <AppFilterGroup filters={filters} activeIndex={0}></AppFilterGroup>;
};

export default PizzaTypeFilter;
