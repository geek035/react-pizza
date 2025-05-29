import { IPicklistRepository } from '../repository/picklist.repository';

export class PicklistService {
	constructor(private readonly picklistRepository: IPicklistRepository) {}

	async getPicklist(attributeId: number) {
		return this.picklistRepository.findPicklistByAttibuteId(attributeId);
	}
}
