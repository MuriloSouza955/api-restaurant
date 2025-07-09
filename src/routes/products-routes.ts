import { ProductController } from '@/controllers/products-controller';
import { Router } from 'express';

const productsRouter = Router();
const productsController = new ProductController()

productsRouter.get('/', productsController.index);
productsRouter.post('/', productsController.create);
productsRouter.put('/:id', productsController.update);
productsRouter.delete('/:id', productsController.delete);

export { productsRouter };