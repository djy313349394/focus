import { describe, it, expect } from 'vitest';
import { strRemove } from '../../../src/utils/data';

describe('strRemove', () => {
    it('移除字符串中的指定字符', () => {
        expect(strRemove('hello world', 'o')).toBe('hell wrld');
    });

    it('按正则语义处理移除目标', () => {
        expect(strRemove('a-b-c', '-')).toBe('abc');
    });

    it('支持数字输入', () => {
        expect(strRemove(12345, '3')).toBe('1245');
    });

    it('空字符串返回空', () => {
        expect(strRemove('', 'a')).toBe('');
    });
});
