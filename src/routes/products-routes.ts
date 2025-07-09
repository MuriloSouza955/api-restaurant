import { ProductController } from '@/controllers/products-controller';
import { Router } from 'express';

const productsRouter = Router();
const productsController = new ProductController()

productsRouter.get('/', productsController.index);

export { productsRouter };