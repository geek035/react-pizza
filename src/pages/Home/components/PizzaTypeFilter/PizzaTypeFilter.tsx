import { AppFilterGroup } from '@components/ui/AppFilterGroup';

const filters = ['Все', 'Мясные', 'Вегетарианская', 'Гриль', 'Острые', 'Закрытые'];

export const PizzaTypeFilter = () => {
	return <AppFilterGroup filters={filters} activeIndex={0}></AppFilterGroup>;
};
