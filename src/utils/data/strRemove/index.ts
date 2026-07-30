/**
 * 【同步方法】移除字符串中的指定字符（基于正则表达式）
 *
 * 将 `rawStr` 中所有匹配 `removeStr` 的子串移除（不区分大小写、全局替换）。
 * `removeStr` 会被直接作为正则表达式的模式部分，因此正则特殊字符（如 `.`、`*` 等）
 * 会按正则语义生效，请确保调用方了解这一点。
 *
 * @param rawStr    - 要处理的原始字符串或数字，非 string/number 类型返回空串
 * @param removeStr - 要匹配并移除的字符（作为正则模式），默认为空串
 * @returns 移除处理后的新字符串，原始入参为空时返回空串
 *
 * @example
 * strRemove('hello world', 'o');  // 'hell wrld'
 * strRemove('a-b-c', '-');        // 'abc'
 * strRemove(12345, '3');          // '1245'
 */
function strRemove(rawStr: string | number = '', removeStr: string | number = ''): string {
    // 类型保护：仅 string / number 合法
    if (typeof rawStr !== 'number' && typeof rawStr !== 'string') {
        return '';
    }

    const strRaw = rawStr.toString();
    const strRemove = removeStr.toString();

    // 空入参直接返回
    if (!strRaw || !strRaw.length) {
        return '';
    }

    // 构造不区分大小写的全局正则表达式并执行替换
    const reg = new RegExp(strRemove, 'gi');
    return strRaw.replace(reg, '');
}

export default strRemove;
