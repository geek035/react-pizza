import Picklist from './picklist';

type UserCart = {
	name: string;
	dough: Picklist;
	size: Picklist;
	quantity: number;
	image: string;
	price: number;
};

export default UserCart;
