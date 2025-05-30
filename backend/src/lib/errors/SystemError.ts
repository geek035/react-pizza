import { ErrorsCodes } from '../enums';

export class SystemError implements Error {
	constructor(
		public message: string,
		public code: ErrorsCodes,
		public name: string = 'System Error',
		public stack: string | undefined = undefined
	) {}
}
