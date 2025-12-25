import { NotFoundException } from '@nestjs/common';
import { GetEstateTransactionPriceUseCase } from './get-estate-transaction-price.usecase';
import { EstateTransactionRepository } from '../repository/estate-transaction.repository';

describe('GetEstateTransactionPriceUseCase', () => {
  test('should return correct price', async () => {
    // Repositoryをモック
    const estateTransactionRepository: EstateTransactionRepository = {
      findValue: jest.fn().mockResolvedValue(1000),
    };
    // Usecaseを作成
    const usecase = new GetEstateTransactionPriceUseCase(
      estateTransactionRepository,
    );

    await expect(
      usecase.execute({ year: 2015, prefCode: 13, type: 1 }),
    ).resolves.toEqual({
      value: 1000,
    });
  });

  test('throws 404 when not found', async () => {
    // Repositoryをモック
    const estateTransactionRepository: EstateTransactionRepository = {
      findValue: jest.fn().mockResolvedValue(null),
    };
    // Usecaseを作成
    const usecase = new GetEstateTransactionPriceUseCase(
      estateTransactionRepository,
    );

    // Usecaseを実行してエラーがスローされるか
    await expect(
      usecase.execute({ year: 2015, prefCode: 1, type: 1 }),
    ).rejects.toBeInstanceOf(NotFoundException);
  });
});
