import type { EstateTransactionType } from './estate-transaction-type.type';
/**
 * 不動産取引価格のデータを扱いやすくした型
 * 例: { year: 2015, prefectureCode: 8, type: 1, value: 22871 }
 * 今回の課題ではvalueだけで十分だが、将来的な拡張性を持たせるために定義
 */
export interface EstateTransaction {
  year: number; // 年度
  prefectureCode: number; // 都道府県コード
  type: EstateTransactionType; // 不動産取引価格の種類
  value: number; // 不動産取引価格 (円 / ㎡)
}
