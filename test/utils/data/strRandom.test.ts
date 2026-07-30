import { describe, it, expect } from 'vitest';
import { strRandom } from '../../../src/utils/data';

describe('strRandom', () => {
    it('默认生成 8 位混合字符串', () => {
        const result = strRandom();
        expect(result).toHaveLength(8);
    });

    it('生成指定长度字符串', () => {
        expect(strRandom(16)).toHaveLength(16);
    });

    it('生成大写字符串', () => {
        const result = strRandom(10, 'capital');
        expect(result).toBe(result.toUpperCase());
    });

    it('生成小写字符串', () => {
        const result = strRandom(10, 'small');
        expect(result).toBe(result.toLowerCase());
    });
});
