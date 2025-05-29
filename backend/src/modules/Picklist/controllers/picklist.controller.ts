import { PicklistService } from '../services';
import { Request, Response } from 'express';

export class PicklistController {
	constructor(private readonly picklistService: PicklistService) {}

	async getPicklist(req: Request, res: Response) {
		const attibuteId = req.body?.attributeId;

		if (!attibuteId) throw new Error('Отсутствует айди атрибута пиклиста');

		const picklist = await this.picklistService.getPicklist(attibuteId);

		res.status(200).json(picklist);
	}
}
