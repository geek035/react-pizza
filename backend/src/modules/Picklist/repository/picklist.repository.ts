import { PicklistItem } from '../entities';
import fs from 'fs/promises';
import path from 'path';

export interface IPicklistRepository {
	findPicklistByAttibuteId(attributeId: number): Promise<Array<PicklistItem>>;
}

export class PicklistRepository implements IPicklistRepository {
	async findPicklistByAttibuteId(attributeId: number): Promise<Array<PicklistItem>> {
		const path = this.getPicklistPath(attributeId);
		const data = await fs.readFile(path, 'utf-8');
		const json: Array<any> = JSON.parse(data);

		const picklist: PicklistItem[] = json.map(
			(object) => new PicklistItem(object.id, object.value, object.name)
		);

		return picklist;
	}

	private getPicklistPath(attributeId: number): string {
		switch (attributeId) {
			case 100:
				return path.resolve(__dirname, 'pizzaDoughPicklist.json');
			case 200:
				return path.resolve(__dirname, 'pizzaSizesPicklist.json');
			case 300:
				return path.resolve(__dirname, 'pizzaTypesPicklist.json');
			default:
				throw new Error('Неизвестный атрибут пиклиста');
		}
	}
}
