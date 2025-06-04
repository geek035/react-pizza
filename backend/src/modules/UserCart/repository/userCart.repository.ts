import { UserCartItem } from '../entities';
import fs from 'fs';
import { join } from 'path';

import { ErrorsCodes } from '@/lib/enums';
import { NodeJSError, SystemError } from '@/lib/errors';
import { appRoot } from '@/paths';

interface UserCartRepositoryModel {
	[key: number]: Array<UserCartItem>;
}

export interface IUserCartRepository {
	createUserCart(userId: number, cart: Array<UserCartItem>): Promise<void>;
	readUserCart(userId: number): Promise<Array<UserCartItem>>;
	updateUserCart(userId: number, cart: Array<UserCartItem>): Promise<void>;
	deleteUserCart(userId: number): Promise<void>;
}

export class UserCartRepository implements IUserCartRepository {
	private static instance: UserCartRepository;

	private readonly repositoryPath = join(appRoot, 'data', 'userCart.json');

	public static getIsntance(): UserCartRepository {
		if (!UserCartRepository.instance) {
			UserCartRepository.instance = new UserCartRepository();
		}

		return UserCartRepository.instance;
	}

	private constructor() {
		try {
			fs.accessSync(this.repositoryPath, fs.constants.F_OK);
		} catch (err) {
			const error = err as NodeJSError;

			if (error.code === 'ENOENT') {
				fs.writeFileSync(this.repositoryPath, '{}', { flag: 'wx' });
			}
		}
	}

	async createUserCart(
		userId: number,
		cart: Array<UserCartItem>
	): Promise<void> {
		let data = await fs.promises.readFile(this.repositoryPath, 'utf-8');
		const json: UserCartRepositoryModel = JSON.parse(data);

		if (json[userId])
			throw new SystemError(
				`Корзина пользователя ${userId} уже существует`,
				ErrorsCodes.REP_EXISTED
			);

		json[userId] = cart;
		data = JSON.stringify(json);

		await fs.promises.writeFile(this.repositoryPath, data);
	}

	async readUserCart(userId: number): Promise<Array<UserCartItem>> {
		const data = await fs.promises.readFile(this.repositoryPath, 'utf-8');
		const json: UserCartRepositoryModel = JSON.parse(data);

		if (!json[userId]) {
			throw new SystemError(
				`Корзина пользователя ${userId} не существует`,
				ErrorsCodes.REP_NOT_FOUND
			);
		}

		return json[userId];
	}

	async updateUserCart(
		userId: number,
		cart: Array<UserCartItem>
	): Promise<void> {
		let data = await fs.promises.readFile(this.repositoryPath, 'utf-8');
		const json: UserCartRepositoryModel = JSON.parse(data);

		if (!json[userId])
			throw new SystemError(
				`Корзина пользователя ${userId} не найдена`,
				ErrorsCodes.REP_NOT_FOUND
			);

		json[userId] = cart;
		data = JSON.stringify(json);

		await fs.promises.writeFile(this.repositoryPath, data);
	}

	async deleteUserCart(userId: number): Promise<void> {
		let data = await fs.promises.readFile(this.repositoryPath, 'utf-8');
		const json: UserCartRepositoryModel = JSON.parse(data);

		if (!json[userId])
			throw new SystemError(
				`Корзина пользователя ${userId} не найдена`,
				ErrorsCodes.REP_NOT_FOUND
			);

		delete json[userId];
		data = JSON.stringify(json);

		await fs.promises.writeFile(this.repositoryPath, data);
	}
}
