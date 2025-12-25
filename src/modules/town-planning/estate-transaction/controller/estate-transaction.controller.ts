import { Controller, Get, Query } from '@nestjs/common';
import { GetEstateTransactionQuery } from '../dto/get-estate-transaction.query';
import { GetEstateTransactionPriceUseCase } from '../usecase/get-estate-transaction-price.usecase';

@Controller('/api/v1/townPlanning/estateTransaction')
export class EstateTransactionController {
  constructor(private readonly getPrice: GetEstateTransactionPriceUseCase) {}

  @Get('/bar')
  async bar(@Query() query: GetEstateTransactionQuery) {
    // UseCaseを呼び出してデータを取得して返却
    return this.getPrice.execute({
      year: query.year,
      prefCode: query.prefCode,
      type: query.type,
    });
  }
}
