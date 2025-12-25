import { Injectable, OnModuleInit } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

import type { EstateTransactionRepository } from '../repository/estate-transaction.repository';
import type { EstateTransactionType } from '../type/estate-transaction-type.type';
import type { EstateTransaction } from '../type/estate-transaction.type';
import type { EstateTransactionJson } from '../type/estate-transaction-json.type';

type Key = string;

@Injectable()
export class JsonEstateTransactionInterface
  implements EstateTransactionRepository, OnModuleInit
{
  private index = new Map<Key, EstateTransaction>();

  onModuleInit() {
    /**
     * JSONファイルからデータを取得してMapに格納
     */
    const filePath = path.resolve(
      process.cwd(),
      'src',
      'assets',
      'estate_transaction.json',
    );
    const raw = fs.readFileSync(filePath, 'utf-8');
    const items: EstateTransactionJson[] = JSON.parse(
      raw,
    ) as EstateTransactionJson[];

    for (const item of items) {
      const key = this.makeKey(item.year, item.prefectureCode, item.type);
      this.index.set(key, {
        year: item.year,
        prefectureCode: item.prefectureCode,
        type: item.type,
        value: item.data.result.years[0].value,
      });
    }
  }

  /**
   * 不動産取引価格 (円 / ㎡) を取得
   */
  findValue(params: {
    year: number;
    prefectureCode: number;
    type: EstateTransactionType;
  }): Promise<number | null> {
    const key = this.makeKey(params.year, params.prefectureCode, params.type);
    return Promise.resolve(this.index.get(key)?.value ?? null);
  }

  private makeKey(
    year: number,
    prefectureCode: number,
    type: EstateTransactionType,
  ): Key {
    return `${year}:${prefectureCode}:${String(type)}`;
  }
}
