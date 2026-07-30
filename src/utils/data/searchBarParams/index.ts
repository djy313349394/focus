/**
 * 浏览器地址栏解析后的参数对象
 */
interface QueryParams {
    [key: string]: string;
}

/**
 * 【同步方法】解析浏览器地址栏传参数据
 *
 * 从当前页面的 `window.location.search` 中提取查询参数，并组装为键值对对象。
 * 仅在浏览器环境下可用，Node / SSR 环境下返回空对象。
 *
 * @param isDecodeURI - 是否对解析出的 value 进行 URL 解码，默认为 false
 * @returns 地址栏解析出来的参数对象
 *
 * @example
 * // 当前 URL 为 https://example.com/?name=abc&age=100
 * searchBarParams();               // { name: 'abc', age: '100' }
 * searchBarParams(true);           // { name: 'abc', age: '100' }（无编码时结果相同）
 */
function searchBarParams(isDecodeURI: boolean = false): QueryParams {
    const dataReturn: QueryParams = {};

    // 非浏览器环境直接返回空对象
    if (typeof window === 'undefined' || !window.location) {
        return dataReturn;
    }

    // 去掉开头的 '?' 符号
    const searchString = window.location.search.substring(1);
    const queryArray = searchString.split('&');

    queryArray.forEach((query) => {
        // 跳过空串（如连续 & 产生的空项）
        if (!query) {
            return;
        }

        // 用解构配合 rest 语法处理 value 中可能存在的 '=' 号
        const [key, ...valueParts] = query.split('=');
        if (!key) {
            return;
        }

        let value = valueParts.join('=');

        // 按需对 value 做 decodeURIComponent 解码
        if (isDecodeURI) {
            value = decodeURIComponent(value);
        }

        dataReturn[key] = value;
    });

    return dataReturn;
}

export default searchBarParams;
