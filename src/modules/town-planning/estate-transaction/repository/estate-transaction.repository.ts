import type { EstateTransactionType } from '../type/estate-transaction-type.type';

// DIトークン定義
export const ESTATE_TRANSACTION_REPOSITORY = Symbol(
  'ESTATE_TRANSACTION_REPOSITORY',
);

export interface EstateTransactionRepository {
  /**
   * 不動産取引価格 (円 / ㎡) を取得
   */
  findValue(params: {
    year: number;
    prefectureCode: number;
    type: EstateTransactionType;
  }): Promise<number | null>;
}
