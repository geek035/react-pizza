import { PicklistService } from '../services';
import { Request, Response } from 'express';

export class PicklistController {
	constructor(private readonly picklistService: PicklistService) {}

	async getPicklist(req: Request, res: Response) {
		const attributeId = Number(req.params.attributeId);

		if (!attributeId) throw new Error('Отсутствует айди атрибута пиклиста');

		const picklist = await this.picklistService.getPicklist(attributeId);

		res.status(200).json(picklist);
	}
}
