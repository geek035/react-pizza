import AppFilterButton from '@components/ui/AppFilterButton';
import AppFilterGroup from '@components/ui/AppFilterGroup';

const PizzaTypeFilter = () => {
	return (
		<AppFilterGroup>
			<AppFilterButton $active={true}>Все</AppFilterButton>
			<AppFilterButton>Мясные</AppFilterButton>
			<AppFilterButton>Вегетарианская</AppFilterButton>
			<AppFilterButton>Гриль</AppFilterButton>
			<AppFilterButton>Острые</AppFilterButton>
			<AppFilterButton>Закрытые</AppFilterButton>
		</AppFilterGroup>
	);
};

export default PizzaTypeFilter;
