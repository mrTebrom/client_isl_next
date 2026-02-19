import { ProductModel } from './product';

export interface LeaderModel {
    id: number;
    product: ProductModel;
    order: number;
}
