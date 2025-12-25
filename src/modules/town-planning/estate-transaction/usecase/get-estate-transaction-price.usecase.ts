import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import {
  ESTATE_TRANSACTION_REPOSITORY,
  type EstateTransactionRepository,
} from '../repository/estate-transaction.repository';

import type { EstateTransactionType } from '../type/estate-transaction-type.type';

/**
 * 不動産取引価格を取得するUsecase
 */
@Injectable()
export class GetEstateTransactionPriceUseCase {
  constructor(
    @Inject(ESTATE_TRANSACTION_REPOSITORY)
    private readonly estateTransactionRepository: EstateTransactionRepository,
  ) {}

  async execute(params: {
    year: number;
    prefCode: number;
    type: EstateTransactionType;
  }) {
    // Usecaseの中でRepositoryを呼び出して不動産取引価格を取得
    const value = await this.estateTransactionRepository.findValue({
      year: params.year,
      prefectureCode: params.prefCode,
      type: params.type,
    });

    // データが存在しない場合はエラーを投げる
    if (value === null) {
      throw new NotFoundException('不動産取引価格が見つかりません');
    }

    return { value };
  }
}
