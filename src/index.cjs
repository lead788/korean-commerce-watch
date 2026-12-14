'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	watchPrice: { path: "/rest/price_watch", method: "POST" },
	checkNaverRank: { path: "/rest/naver_rank", method: "POST" },
};

/** 가격 변동 감지 */
function watchPrice(input, options) {
	return request(OPS.watchPrice, input, options);
}

/** 검색 순위 확인 */
function checkNaverRank(input, options) {
	return request(OPS.checkNaverRank, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		watchPrice: bind(watchPrice),
		checkNaverRank: bind(checkNaverRank),
	};
}

module.exports = watchPrice;
module.exports.default = watchPrice;
Object.assign(module.exports, { watchPrice, checkNaverRank, createClient, ApickError });
