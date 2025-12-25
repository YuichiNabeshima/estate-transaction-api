import type { EstateTransactionType } from './estate-transaction-type.type';

/**
 * assets/estate_transaction.jsonのデータ型
 */
export interface EstateTransactionJson {
  year: number;
  prefectureCode: number;
  type: EstateTransactionType;
  data: {
    result: {
      prefectureCode: string;
      prefectureName: string;
      type: string;
      years: { year: number; value: number }[];
    };
  };
}
