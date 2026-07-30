// ========================================== 颜色处理工具库
import { colorDark, colorHex, colorLight, colorRGB, colorMake } from './color';
// ========================================== 数据处理工具库
import {
    numRandom,
    objCopy,
    searchBarParams,
    strRandom,
    strRemove,
    toDate,
    toNumber,
    toObject,
    toQueryString,
} from './data';
// ========================================== 接口请求工具库
import {
    calldeal,
    download,
    http,
    showToast,
    showLoading,
    hideLoading,
    queue,
    request,
    upload,
} from './network';
// ========================================== webview缓存工具库
import { cacheForever, cacheMemory, cacheShort } from './storage';
// ========================================== 系统信息/操作工具库
import { config, nodeInfo, pageJump, runtimeType, systemInfo } from './sys';

// 统一对外暴露所有公开方法
export {
    // ----- 颜色
    colorDark,
    colorHex,
    colorLight,
    colorRGB,
    colorMake,
    // ----- 数据
    numRandom,
    objCopy,
    searchBarParams,
    strRandom,
    strRemove,
    toDate,
    toNumber,
    toObject,
    toQueryString,
    // ----- 网络
    calldeal,
    download,
    http,
    showToast,
    showLoading,
    hideLoading,
    queue,
    request,
    upload,
    // ----- 缓存
    cacheForever,
    cacheMemory,
    cacheShort,
    // ----- 系统
    config,
    nodeInfo,
    pageJump,
    runtimeType,
    systemInfo,
};
