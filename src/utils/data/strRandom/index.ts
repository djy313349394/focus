/**
 * 随机字符串生成的大小写模式
 * - mixture : 混合大小写（数字 + 小写字母 + 大写字母）
 * - capital : 全大写
 * - small   : 全小写
 */
export type RandomStringType = 'mixture' | 'capital' | 'small';

/**
 * 随机字符串的字符池（包含数字 + 小写字母 + 大写字母）
 */
const CHARS = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';

/**
 * 【同步方法】生成随机字符串
 *
 * 从 [0-9a-zA-Z] 字符集中随机选取指定长度的字符串，并支持控制输出字符的大小写。
 * 生成流程：先产生混合字符串，再根据 type 参数做大小写转换。
 *
 * @param length - 生成的字符串长度，默认为 8
 * @param type   - 生成的字符串大小写情况，默认为 'mixture'（混合）
 * @returns 生成的随机字符串
 *
 * @example
 * strRandom();              // 'Ab3Cd9Xy'
 * strRandom(10, 'capital'); // 'QV8K2W1P4X'
 * strRandom(6, 'small');    // 'a3xq9k'
 */
function strRandom(length: number = 8, type: RandomStringType | string = 'mixture'): string {
    let result = '';

    // 从字符池中随机选取指定数量的字符
    for (let i = 0; i < length; i++) {
        const index = Math.round(Math.random() * (CHARS.length - 1));
        result += CHARS.charAt(index);
    }

    // 根据类型做大小写转换
    const lowerType = type.toLowerCase();
    if (lowerType === 'capital') {
        return result.toUpperCase();
    }
    if (lowerType === 'small') {
        return result.toLowerCase();
    }

    // mixture 直接返回
    return result;
}

export default strRandom;
