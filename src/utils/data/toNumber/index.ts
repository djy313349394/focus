/**
 * 【同步方法】将数据转换为 number 浮点数类型
 *
 * 支持将字符串或数字转换为数值，可选择保留指定小数位数。
 * 如果入参既不是字符串也不是数字，则返回 null。
 *
 * @param data     - 要转换的数据（字符串或数字）
 * @param decimals - 要保留的小数位数，不传则保留原精度
 * @returns 转换后的浮点数字，非法输入返回 null
 *
 * @example
 * toNumber('3.14159');      // 3.14159
 * toNumber('3.14159', 2);   // 3.14
 * toNumber(200);            // 200
 * toNumber('100');          // 100
 */
function toNumber(data: string | number, decimals?: number): number | null {
    // 类型保护：仅处理 string 和 number
    if (typeof data !== 'number' && typeof data !== 'string') {
        return null;
    }

    // 安全地将 data 转为字符串（空字符串兜底为 '0'）
    const strData: string = typeof data === 'number'
        ? data.toString()
        : data.length > 0
            ? data
            : '0';
    const parts = strData.split('.');

    // 包含小数点的处理分支
    if (parts.length >= 2) {
        let numData = parseFloat(data as string);
        numData = numData || 0;

        // 确定小数位数：优先使用调用者指定的 decimals，否则保留原字符串的小数位
        let decimalLength = parts[1].length;
        if (typeof decimals === 'number' && decimals >= 0) {
            decimalLength = decimals;
        }

        // 构建乘法因子（如 2 位小数对应 100）
        let realDecimal = '1';
        if (decimalLength > 0) {
            for (let i = 0; i < decimalLength; i++) {
                realDecimal += '0';
            }
        }

        const numDecimal = parseInt(realDecimal, 10);
        return Math.round(numData * numDecimal) / numDecimal;
    }

    // 整数处理分支
    const numData = parseInt(data as string, 10);
    return numData || 0;
}

export default toNumber;
