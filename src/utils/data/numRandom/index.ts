/**
 * 【同步方法】生成随机数
 *
 * 在指定的最小值和最大值区间内生成一个随机数字，可选择保留指定的小数位数。
 * 当入参的 min 大于 max 时会自动交换，确保区间有效。
 *
 * @param min      - 最小值，默认为 0
 * @param max      - 最大值，默认为 9
 * @param decimals - 要生成的小数位数，默认为 0（生成整数）
 * @returns 生成的随机数字
 *
 * @example
 * numRandom(1, 100);       // 42（整数）
 * numRandom(1, 100, 2);    // 42.68（两位小数）
 */
function numRandom(min: number = 0, max: number = 9, decimals: number = 0): number {
    // 确保 min 始终小于 max，避免使用者传反了参数
    const realMin = min < max ? min : max;
    const realMax = min < max ? max : min;

    // 小数位乘法因子，用于后续还原（如 2 位小数则为 "100"）
    let decimalMultiplier = '1';
    let currentMin = realMin;
    let currentMax = realMax;

    // 需要小数的场景：将范围按小数位放大为整数范围
    if (decimals > 0) {
        let strMin = realMin.toString();
        let strMax = realMax.toString();

        for (let i = 0; i < decimals; i++) {
            strMin += '0';
            strMax += '0';
            decimalMultiplier += '0';
        }

        currentMin = parseInt(strMin, 10);
        currentMax = parseInt(strMax, 10);
    }

    // 在放大后的整数范围内取随机值
    let result = Math.floor(Math.random() * (currentMax - currentMin + 1) + currentMin);

    // 有小数位时缩回原量级
    if (decimals > 0) {
        result = result / parseInt(decimalMultiplier, 10);
    }

    return result;
}

export default numRandom;
