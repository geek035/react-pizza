import { ErrorsCodes } from '../enums';

export class SystemError extends Error {
	constructor(
		public message: string,
		public error: ErrorsCodes
	) {
		super(message);
	}
}
