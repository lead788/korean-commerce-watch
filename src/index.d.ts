export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface WatchPriceInput {
	/** 상품 페이지 주소. */
	url: string;
	/** 가격 요소 선택자. 없으면 JSON-LD·본문 패턴을 씁니다. */
	selector?: string;
	/** 이전 가격(숫자). */
	previous_price?: number;
}
/** 가격 변동 감지 */
export function watchPrice(input: WatchPriceInput, options?: ApickOptions): Promise<ApickResponse>;

export interface CheckNaverRankInput {
	/** 검색어(한글 가능, 1~100자). */
	keyword: string;
	/** 결과 수(1~50, 기본 20). */
	limit?: number;
}
/** 검색 순위 확인 */
export function checkNaverRank(input: CheckNaverRankInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	watchPrice(input: WatchPriceInput, options?: ApickOptions): Promise<ApickResponse>;
	checkNaverRank(input: CheckNaverRankInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof watchPrice;
export default main;
