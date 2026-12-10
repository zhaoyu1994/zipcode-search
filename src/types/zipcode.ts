/**
 * 郵便番号検索 API の検索結果
 */
export type ZipCodeResult = {
    zipcode: string;
    prefcode: string;
    address1: string;
    address2: string;
    address3: string;
    kana1: string;
    kana2: string;
    kana3: string;
};

/**
 * 郵便番号検索 API のレスポンス
 */
export type ZipCodeApiResponse = {
    status: number;
    message: string | null;
    results: ZipCodeResult[] | null;
};
