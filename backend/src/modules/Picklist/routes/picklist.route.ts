import { PicklistController } from '../controllers';
import { PicklistRepository } from '../repository';
import { PicklistService } from '../services';
import { Router } from 'express';

export const picklistRoute = Router();

const picklistRepository = new PicklistRepository();
const picklistService = new PicklistService(picklistRepository);
const picklistController = new PicklistController(picklistService);

picklistRoute.get(
	'/:attributeId',
	picklistController.getPicklist.bind(picklistController)
);
