import { describe, it, expect } from 'vitest';
import { toDate } from '../../../src/utils/data';

describe('toDate', () => {
    it('按默认符号格式化时间戳', () => {
        const result = toDate(1218167130000);
        expect(result).toMatch(/^\d{4}\/\d{2}\/\d{2} \d{2}:\d{2}:\d{2}$/);
    });

    it('按指定符号格式化', () => {
        const result = toDate(1218167130000, '-');
        expect(result).toContain('-');
        expect(result).not.toContain('/');
    });

    it('无效时间戳返回空字符串', () => {
        expect(toDate('not-a-number')).toBe('');
    });
});
