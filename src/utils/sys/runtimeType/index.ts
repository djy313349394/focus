import config from '../config';
import type { type_platform_runtime } from '../type';

/**
 * 【同步方法】获取当前程序运行环境
 * @return 运行环境标识字符串
 */
function runtimeType(): type_platform_runtime {
    
    // 初始化返回数据
    let data_return: type_platform_runtime = 'NOT-UNI';
    // 获取框架配置文件信息
    let obj_config = (config('get') as any).focus;
    // 如果配置文件标记是“非UNI”环境
    if (obj_config.runtime == 'NOT-UNI') { data_return = 'NOT-UNI'; }
    // 如果是“UNI”环境
    else {
        // 获取平台信息
        let obj_system = (uni as any).getSystemInfoSync();
        
        // 平台信息有效
        if (typeof(obj_system) == 'object')
        {
            // 如果是APP环境、但还没有做APP环境专门适配
            if (obj_system.platform == 'android' || obj_system.platform == 'ios')
            {
                // 如果有nvue判断条件，并且成功
                if (obj_config.hasNVUE && (obj_system.Page as any).$scope && (obj_system.Page as any).$scope.nvue) { data_return = 'APP-NVUE'; }
                // 否则就还是通用APP环境
                else { data_return = 'APP-PLUS'; }
            }
            // 小程序环境
            else if (obj_system.platform == 'mp-weixin' || obj_system.platform == 'mp-baidu' || obj_system.platform == 'mp-alipay' || obj_system.platform == 'mp-toutiao' || obj_system.platform == 'mp-qq') {
                data_return = 'MP-WEIXIN';
            }
            // H5 环境
            else if (obj_system.platform == 'h5') { data_return = 'UNI-H5'; }
            // 默认情况，不处理
            else { data_return = 'UNI-H5'; }
        }
    }
    
    // 返回结果数据
    return data_return;
}

export default runtimeType;
