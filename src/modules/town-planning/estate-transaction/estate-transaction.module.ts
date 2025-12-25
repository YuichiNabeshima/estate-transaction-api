import { Module } from '@nestjs/common';
import { EstateTransactionController } from './controller/estate-transaction.controller';
import { GetEstateTransactionPriceUseCase } from './usecase/get-estate-transaction-price.usecase';
import { ESTATE_TRANSACTION_REPOSITORY } from './repository/estate-transaction.repository';
import { JsonEstateTransactionInterface } from './infrastructure/json-estate-transaction.interface';

@Module({
  controllers: [EstateTransactionController],
  providers: [
    GetEstateTransactionPriceUseCase,
    JsonEstateTransactionInterface,
    {
      provide: ESTATE_TRANSACTION_REPOSITORY,
      useExisting: JsonEstateTransactionInterface,
    },
  ],
})
export class EstateTransactionModule {}
