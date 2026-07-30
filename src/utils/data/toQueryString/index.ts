import toObject from '../toObject';

/**
 * 查询参数的原始数据（键值对对象）
 */
interface QueryData {
    [key: string]: unknown;
}

/**
 * 【同步方法】将对象 / JSON 字符串转换为 query 查询字符串
 *
 * 内部先通过 toObject() 将任意输入转为纯对象，再遍历其键值拼装成 `key=value&...` 格式。
 * 对象类型的 value 会先 JSON.stringify 为一串 JSON 文本再拼入。
 *
 * @param data        - 要转换的数据（对象或 JSON 字符串）
 * @param isEncodeURI - 是否对转换后的 value 进行 URL 编码，默认为 false
 * @returns 转换后的编码字符串；入参无法解析为对象时返回空串
 *
 * @example
 * toQueryString({ name: 'abc', age: 100 });           // 'name=abc&age=100'
 * toQueryString({ key: 'hello world' }, true);         // 'key=hello%20world'
 * toQueryString({ data: { a: 1 } });                   // 'data={"a":1}'
 * toQueryString('{"x":1,"y":2}');                      // 'x=1&y=2'
 */
function toQueryString(data: string | object, isEncodeURI: boolean = false): string {
    // 统一转换为纯对象
    const objData = toObject(data);

    if (!objData) {
        return '';
    }

    let result = '';

    // 遍历对象中的每一对键值
    for (const k in objData as QueryData) {
        let eleValue = (objData as QueryData)[k];

        // 对象类型的值做 JSON 序列化处理
        if (typeof eleValue === 'object') {
            try {
                eleValue = JSON.stringify(eleValue);
            } catch (e) {
                eleValue = '';
            }
        } else {
            eleValue = String(eleValue);
        }

        // 按需进行 URL 编码
        if (isEncodeURI) {
            result += `${k}=${encodeURIComponent(eleValue as string)}&`;
        } else {
            result += `${k}=${eleValue}&`;
        }
    }

    // 去掉末尾多余的 '&'
    if (result.length > 0) {
        result = result.substring(0, result.length - 1);
    }

    return result;
}

export default toQueryString;
