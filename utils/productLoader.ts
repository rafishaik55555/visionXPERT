import { loadConfig } from './configLoader';
import type { MiscellaneousProductList, ServiceProductList } from '../types';

export function loadProduct<T extends 'misc' | 'professional-services'>(
  type: T
): T extends 'miscellaneous' ? MiscellaneousProductList : ServiceProductList {
  return loadConfig(`products/${type}`) as any;
}
