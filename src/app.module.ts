import { Module } from '@nestjs/common';
import { EstateTransactionModule } from './modules/town-planning/estate-transaction/estate-transaction.module';

@Module({
  imports: [EstateTransactionModule],
})
export class AppModule {}
