import { ESTATE_TRANSACTION_TYPE } from '../constant/estate-transaction-type.constant';

/**
 * 不動産取引価格の種類の型
 * 例: 1 | 2
 */
export type EstateTransactionType = keyof typeof ESTATE_TRANSACTION_TYPE;
