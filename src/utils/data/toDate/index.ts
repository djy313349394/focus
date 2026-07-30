/**
 * 补零工具：将小于 10 的数字补齐为两位字符串
 * @param value - 数值
 * @returns 补零后的字符串
 */
function pad(value: number): string {
    return value < 10 ? `0${value}` : String(value);
}

/**
 * 【同步方法】将时间戳转换为可读的日期时间格式字符串
 *
 * 支持的入参类型为数值型时间戳（毫秒）或包含数字的字符串。
 * 输出格式为 `YYYY${symbol}MM${symbol}DD HH:mm:ss`。
 *
 * @param timestamp - 要转换的时间戳（毫秒，如 1218167130000）
 * @param symbol    - 日期之间的间隔符号，默认为 '/'
 * @returns 年月日时分秒字符串，无效入参返回空串
 *
 * @example
 * toDate(1218167130000);          // '2008/08/08 08:05:30'
 * toDate(1218167130000, '-');      // '2008-08-08 08:05:30'
 */
function toDate(timestamp: string | number, symbol: string = '/'): string {
    // 类型保护
    if (typeof timestamp !== 'string' && typeof timestamp !== 'number') {
        return '';
    }

    // 安全地将入参转换为整形毫秒值
    const numTimestamp = Math.round(parseFloat(String(timestamp)));
    const date = new Date(numTimestamp);

    // 无效时间戳（如 NaN、超大值等）返回空串
    if (Number.isNaN(date.getTime())) {
        return '';
    }

    // 提取年/月/日/时/分/秒
    const year = date.getFullYear();
    const month = pad(date.getMonth() + 1);   // getMonth 从 0 计数
    const day = pad(date.getDate());
    const hour = pad(date.getHours());
    const minute = pad(date.getMinutes());
    const seconds = pad(date.getSeconds());

    return `${year}${symbol}${month}${symbol}${day} ${hour}:${minute}:${seconds}`;
}

export default toDate;
