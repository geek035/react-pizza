import { userCartRoute } from './modules/UserCart';
import express from 'express';
import path from 'path';

import { picklistRoute } from '@modules/Picklist';
import { pizzaProductRoute } from '@modules/PizzaProduct';

export const createApp = () => {
	const app = express();

	app.use(express.json());

	app.use('/static', express.static(path.join(__dirname, '..', 'public')));

	app.use('/picklist', picklistRoute);

	app.use('/pizzaProducts', pizzaProductRoute);

	app.use('/userCart', userCartRoute);

	return app;
};
