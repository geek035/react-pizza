export class PizzaProduct {
	constructor(
		public id: number,
		public name: string,
		public dough: Array<number>,
		public sizes: Array<number>,
		public type: Array<number>,
		public image: string,
		public price: number,
		public rating: number
	) {}
}
