import { PicklistItem } from '../entities';
import fs from 'fs/promises';
import path from 'path';

import { appRoot } from '@/paths';

export interface IPicklistRepository {
	findPicklistByAttibuteId(attributeId: number): Promise<Array<PicklistItem>>;
}

export class PicklistRepository implements IPicklistRepository {
	async findPicklistByAttibuteId(
		attributeId: number
	): Promise<Array<PicklistItem>> {
		const path = this.getPicklistPath(attributeId);
		const data = await fs.readFile(path, 'utf-8');
		const json: Array<PicklistItem> = JSON.parse(data);

		const picklist: PicklistItem[] = json.map(
			(object) => new PicklistItem(object.id, object.value, object.name)
		);

		return picklist;
	}

	private getPicklistPath(attributeId: number): string {
		switch (attributeId) {
			case 100:
				return path.join(appRoot, 'data', 'pizzaDoughPicklist.json');
			case 200:
				return path.join(appRoot, 'data', 'pizzaSizesPicklist.json');
			case 300:
				return path.join(appRoot, 'data', 'pizzaTypesPicklist.json');
			default:
				throw new Error('Неизвестный атрибут пиклиста');
		}
	}
}
