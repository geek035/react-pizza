import { PicklistAttributesIds, PicklistItem, useGetPicklistQuery } from '@api/picklist';

export const usePizzaAttributes = (): [PicklistItem[], PicklistItem[]] => {
	const { data: doughList = [] } = useGetPicklistQuery(PicklistAttributesIds.Dough);
	const { data: sizesList = [] } = useGetPicklistQuery(PicklistAttributesIds.Sizes);

	return [doughList, sizesList];
};
