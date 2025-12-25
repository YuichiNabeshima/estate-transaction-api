# 不動産取引価格を検索するAPI

## 概要
不動産取引価格を検索するAPIです。
JSONデータを元に、条件に一致する取引価格（円 / ㎡）を返却します。

## ■ API仕様
### エンドポイント

`GET: http://localhost:3000/api/v1/townPlanning/estateTransaction/bar`

### クエリパラメーター

例）`GET: http://localhost:3000/api/v1/townPlanning/estateTransaction/bar?prefCode=13&year=2015&type=1`

| Name            | Description                         | Validation                              | Required |
|-----------------|-------------------------------------|------------------------------------------|----------|
| year            | 年度<br>指定可能年度: 2009–2021年   | 2015年から2018年の値であること           | True     |
| prefCode  | 都道府県（関東のみ）                | 関東のみのコードであること               | True     |
| type            | 1：住宅地<br>2：商業地              | 1 ~ 2 の値であること                     | True     |

### レスポンス
レスポンス形式の指定がなかったため、価格のみを返却する `{ value: number }` としています。

### レスポンス例
```json
{
  "value": 324740
}
```

## ディレクトリ構成
```
.
└── src/
    └── assets/estate_transaction.json
    └── modules/
        └── town-planning/
            └── estate-transaction/
                ├── constant/ # 定数定義
                ├── controller/
                ├── dto/ # controllerで仕様するDTO
                ├── usecase/
                ├── repository/
                ├── infrastructure/
                ├── type/ # 型定義
                └── estate-transaction.module.ts
```

## 備考

本課題では NestJS のベストプラクティスに従い、
`modules` 配下に `town-planning/estate-transaction` を配置しています。

クエリパラメータのバリデーションは NestJS の推奨に従い、DTO クラスで行っています。
今回は必須チェックや数値の範囲チェックなど汎用的な入力バリデーションが中心であったため、
ビジネスロジック層である UseCase 層にはバリデーションを記載していません。
一方で、データの存在チェックなどドメイン固有のバリデーションについては、
UseCase 層で行う想定としています。

本仕様では、正常なクエリパラメータが渡された場合はデータが必ず存在する前提とし、
万が一データが存在しない場合は UseCase 層でエラーを投げる実装としています。

テストについては以下の方針で実装しています。

- Controller のテスト  
  - UseCase をモック化し、返却値が正しいこと
  - Controller に渡されたパラメータが UseCase に適切に渡されていることを検証

- UseCase のテスト  
  - Repository をモック化し、正常系の返却値を検証
  - データが存在しない場合のエラーケースを検証
