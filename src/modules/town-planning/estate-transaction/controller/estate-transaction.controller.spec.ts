import { Test, TestingModule } from '@nestjs/testing';
import { EstateTransactionController } from './estate-transaction.controller';
import { GetEstateTransactionPriceUseCase } from '../usecase/get-estate-transaction-price.usecase';
import { EstateTransactionModule } from '../estate-transaction.module';

describe('EstateTransactionController', () => {
  let controller: EstateTransactionController;
  let usecase: Pick<GetEstateTransactionPriceUseCase, 'execute'>;

  beforeEach(async () => {
    usecase = {
      execute: jest.fn().mockResolvedValue({ value: 324740 }),
    };
    const app: TestingModule = await Test.createTestingModule({
      imports: [EstateTransactionModule],
    })
      .overrideProvider(GetEstateTransactionPriceUseCase) // UsecaseをOverrideしてモックを注入
      .useValue(usecase as GetEstateTransactionPriceUseCase)
      .compile();

    controller = app.get<EstateTransactionController>(
      EstateTransactionController,
    );
  });

  describe('bar', () => {
    it('should return the correct data', async () => {
      expect(
        await controller.bar({ year: 2015, prefCode: 13, type: 1 }),
      ).toEqual({
        value: 324740,
      });
    });

    it('calls usecase with mapped params', async () => {
      await controller.bar({
        year: 2015,
        prefCode: 13,
        type: 1,
      });

      // Usecaseに正しいパラメータが渡されているか
      expect(usecase.execute).toHaveBeenCalledWith({
        year: 2015,
        prefCode: 13,
        type: 1,
      });
    });
  });
});
