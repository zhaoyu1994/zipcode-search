import type {
  ZipCodeApiResponse,
  ZipCodeResult,
} from '../types/zipcode';

const API_BASE_URL = 'https://zipcloud.ibsnet.co.jp/api/search';

/**
 * 郵便番号から住所を検索する
 */
export const searchAddressByZipCode = async (
  zipCode: string,
): Promise<ZipCodeResult[]> => {
  const params = new URLSearchParams({
    zipcode: zipCode,
  });

  const response = await fetch(`${API_BASE_URL}?${params.toString()}`);

  // HTTP 通信エラーを確認する
  if (!response.ok) {
    throw new Error('通信に失敗しました。時間をおいて再度お試しください。');
  }

  const data: ZipCodeApiResponse = await response.json();

  // API の処理結果を確認する
  if (data.status !== 200) {
    throw new Error(data.message ?? '住所の検索に失敗しました。');
  }

  // 検索結果が存在しない場合は空配列を返す
  return data.results ?? [];
};
