import runtimeType from '../runtimeType';
import config from '../config';
import cacheMemory from '../../storage/cacheMemory';
import strRemove from '../../data/strRemove';
import type { type_way_pageJump, face_nodeInfo } from '../type';

/** 【异步方法】页面跳转方法 */
function pageJump(type: type_way_pageJump = "navigate", data: face_nodeInfo = {}): void {
    
    // 获取当前运行环境
    let runType = runtimeType();
    // 获取配置文件中的focus设置信息
    let config_file = (config('get') as any).focus;
    // 公共的页面跳转参数
    let obj_unifyParam: Record<string, any> = {};
    
    // ---------------------------------------------------- 1. pageJump公共参数
    // 1.1. 跳转页面路径名
    obj_unifyParam["url"] = (typeof(data)=='object') ? (data as any).pagePath : data;
    // 1.2. 节点信息
    let obj_node = (config_file.pageJump == 'node') ? strRemove( (data as any).nodeInfo, ' ') : '';
    // 如果节点信息拼接成地址
    if (obj_node && (typeof(obj_node)=='string' && obj_node.length>0)) {
        // 节点信息字符串用'&'切割
        let arr_data = obj_node.split('&');
        // 循环切割后的字符串数组
        for (let i = 0; i < arr_data.length; i++)
        {
            // 节点字符串必须包含'='
            if (arr_data[i].indexOf('=') >= 0)
            {
                // 分离key和value
                let key = arr_data[i].split("=")[0];
                let value = arr_data[i].split("=")[1];
                // url编码转换
                if (config_file.nodeInfo == 'url') {
                    // 将节点信息数据保存到内存里
                    let obj_cache: Record<string, any> = {};
                    obj_cache[key] = value;
                    // 添加 临时内存数据
                    cacheMemory('set', obj_cache);
                }
                // 判读如果config中配置将节点信息保存到url路径中
                else {
                    // 给跳转路径拼接节点信息数据
                    obj_unifyParam["url"] += '/' + key + '/' + value;
                }
            }
        }
    }
    // 传递节点信息以 memory 或 pageNode 方式进行
    else if (typeof(obj_node)=='object') {
        // 将节点信息数据 保存到内存里
        let obj_cache: Record<string, any> = {}; obj_cache['$focus_sys_nodeData_bridge'] = obj_node;
        cacheMemory('set', obj_cache);
    }
    // 1.2. 其它参数
    if (typeof(data)=='object') {
        for (let key in data as Record<string, any>) {
            // 排除掉：跳转页面路径名、关联的节点信息
            if (key!='pagePath' && key!='nodeInfo') {
                // 加入到页面跳转参数中
                obj_unifyParam[key] = (data as any)[key];
            }
        }
    }
    
    // ---------------------------------------------------- 2. 调用处理
    // 如果是"非UNI"环境
    if (runType == 'NOT-UNI')
    {
        // 跳转到target中指定的url
        window.location.href = obj_unifyParam["url"];
    }
    // 如果是UNI环境
    else {
        // 去除uniapp api方法列表中多余的数据属性
        delete obj_unifyParam.pagePath; // 删除节点信息
        delete obj_unifyParam.nodeInfo; // 删除节点地址
        
        // 2.1 保留当前页面跳转
        if (type == "navigate") {
            (uni as any).navigateTo(obj_unifyParam);
        }
        // 2.2 关闭当前页面跳转
        else if (type == "redirect") {
            (uni as any).redirectTo(obj_unifyParam);
        }
        // 2.3 关闭所有页面跳转
        else if (type == "relaunch") {
            (uni as any).reLaunch(obj_unifyParam);
        }
        // 2.4 跳转到tabBar页面
        else if (type == "switchTab") {
            (uni as any).switchTab(obj_unifyParam);
        }
    }
    
}

export default pageJump;
