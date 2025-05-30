export class NodeJSError extends Error {
	constructor(
		public code: string,
		public path?: string,
		public errno?: number,
		public syscall?: string
	) {
		super();
	}
}
