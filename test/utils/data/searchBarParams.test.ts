import { describe, it, expect, vi } from 'vitest';
import { searchBarParams } from '../../../src/utils/data';

describe('searchBarParams', () => {
    it('解析地址栏参数', () => {
        vi.stubGlobal('location', { search: '?name=abc&age=100' });

        expect(searchBarParams()).toEqual({ name: 'abc', age: '100' });

        vi.unstubAllGlobals();
    });

    it('对 value 进行 URL 解码', () => {
        vi.stubGlobal('location', { search: '?key=hello%20world' });

        expect(searchBarParams(true)).toEqual({ key: 'hello world' });

        vi.unstubAllGlobals();
    });

    it('value 包含等号时完整保留', () => {
        vi.stubGlobal('location', { search: '?equation=a=b' });

        expect(searchBarParams()).toEqual({ equation: 'a=b' });

        vi.unstubAllGlobals();
    });

    it('无参数时返回空对象', () => {
        vi.stubGlobal('location', { search: '' });

        expect(searchBarParams()).toEqual({});

        vi.unstubAllGlobals();
    });
});
