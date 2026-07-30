import config from '../config';
import cacheMemory from '../../storage/cacheMemory';
import type { face_sysInfo } from '../type';

/**
 * 【同步方法】获取当前设备操作系统信息
 * @param type 获取执行类型，值域解释：get-获取系统信息、set-设置系统信息
 * @param data 如果在set模式下，会使用到这个传入的系统信息
 * @return 当前设备操作系统信息对象
 */
function systemInfo(type: string = 'get', data: face_sysInfo = {}): object {
    
    // 初始化返回数据
    let data_return: object = {};
    // 临时变量名
    let str_name = '$focus_sys_systemInfo';
    
    // 如果是"get"模式
    if (type == 'get')
    {
        // 读取临时数据
        let save_memory = cacheMemory('get') as Record<string, any>;
        // 临时数据数据存在
        if (save_memory && save_memory[str_name]) {
            // 返回值赋值
            data_return = save_memory[str_name];
        }
        // 如果临时数据数据不存在
        else {
            // 获取框架配置文件信息
            let focus_config = (config('get') as any).focus;
            // 获取系统信息
            let obj_sys: any = {};
            // 如果是"非UNI"环境
            if (focus_config.runtime == 'NOT-UNI')
            {
                // 获取操作系统信息
                obj_sys = {
                    platform: 'NOT-UNI',
                    version: navigator.userAgent,
                    DPI: window.devicePixelRatio,
                    language: navigator.language,
                };
            }
            // 如果是UNI环境
            else {
                // 获取uni系统信息api
                obj_sys = (uni as any).getSystemInfoSync();
            }
            // 将数据更新到内存
            let obj_newsave: Record<string, any> = {}; obj_newsave[str_name] = obj_sys;
            cacheMemory('set', obj_newsave);
            // 赋值给返回数据
            data_return = obj_sys;
        }
    }
    
    // 如果是"set"模式
    else if (type == 'set')
    {
        // 将传入数据更新到内存
        let obj_newsave: Record<string, any> = {}; obj_newsave[str_name] = data;
        cacheMemory('set', obj_newsave);
        // 标记赋值成功
        data_return = { result: true };
    }
    
    // 返回结果数据
    return data_return;
}

export default systemInfo;
