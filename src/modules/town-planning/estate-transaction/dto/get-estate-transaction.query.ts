import { Type } from 'class-transformer';
import { IsIn, IsInt } from 'class-validator';
import { KANTO_PREF_CODES } from '../constant/kanto-pref-codes.constant';
import type { EstateTransactionType } from '../type/estate-transaction-type.type';

/**
 * 不動産取引価格APIのリクエストパラメータDTO
 * リクエストパラメータのバリデーションを行う
 */
export class GetEstateTransactionQuery {
  @Type(() => Number)
  @IsInt()
  @IsIn([2015, 2016, 2017, 2018])
  year!: number;

  @Type(() => Number)
  @IsInt()
  @IsIn([...KANTO_PREF_CODES])
  prefCode!: number;

  @Type(() => Number)
  @IsInt()
  @IsIn([1, 2])
  type!: EstateTransactionType;
}
