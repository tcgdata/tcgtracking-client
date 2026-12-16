import { z } from 'zod';
import { LooseIsoDateTime } from '../validators';

export const ProductDetailSchema = z.object({
  productId: z.number(),
  name: z.string(),
  cleanName: z.string(),
  imageUrl: z.string(),
  categoryId: z.number(),
  groupId: z.number(),
  url: z.string(),
  modifiedOn: LooseIsoDateTime,
  imageCount: z.number(),
  presaleInfo: z.object({
    isPresale: z.boolean(),
    releasedOn: z.union([z.iso.date(), z.iso.datetime()]).nullable(),
    note: z.string().nullable(),
  }),
  extendedData: z.array(
    z.object({
      name: z.string(),
      displayName: z.string(),
      value: z.string(),
    })
  ),
});

export type ProductDetail = z.infer<typeof ProductDetailSchema>;
