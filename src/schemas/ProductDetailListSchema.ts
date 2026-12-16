import { z } from 'zod';
import { ProductDetailSchema } from './ProductDetailSchema';

export const ProductDetailListSchema = z.object({
  totalItems: z.number(),
  success: z.boolean(),
  errors: z.array(z.unknown()),
  results: z.array(ProductDetailSchema),
});

export type ProductDetailList = z.infer<typeof ProductDetailListSchema>;
