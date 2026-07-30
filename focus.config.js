/**
 * focus全局配置文件
 * @description 请不要直接修改此文件，将此文件复制到项目的“@”目录，可对复制后的文件进行自定义配置
 */
export default {
    
    /** 主题颜色 */
    color: {
        primary: '#2468F1', // 主题色
        success: '#39B54A', // 成功色
        warning: '#FF9900', // 警告色
        error: '#FF2D2D', // 错误色
        info: '#C8C9CC', // 辅助色
        font: '#000000', // 一级文字色
    },
    
    /** 网络请求通用IP地址头部 */
    http: {
        /** 开发环境 */
        development: '',
        /** 生产环境 */
        production: ''
    },
    
    /** 网络请求通用配置 */
    network: {
        // ============================================ 常用：
        /** 接口请求方式，GET、POST等 【request】 */
        method: "get",
        /** 请求接口地址 【request/upload/download】 */
        url: "",
        /** 地址栏需要传递数据 【request/upload/download】 */
        pathData: {},
        /** 普通要传输的数据 【request/upload】 */
        data: {},
        /** 需要上传的文件列表，元素示例：{name:"(文件对应的接收key)",data:"(文件资源/地址)"} 【upload】 */
        files: [],
        /** 请求过程中loading弹框的文字内容 (null为不显示loading弹框) 【request/upload/download】 */
        loadingText: '请求中',
        /** 请求的进度变化监听函数 【upload/download】 */
        progress: function () {},
        /** 请求成功后的回调函数 【request/upload/download】 */
        success: function () {},
        /** 请求失败后的回调函数 【request/upload/download】 */
        fail: function () {},
        
        // ============================================ 请求头：
        /** 请求头设置，默认会添加：Content-type 【request/upload/download】 */
        header: {},
        /** 设置请求头中的Content-Type值，1：application/json 2：x-www 【request】 */
        contentType: 1,

        // ============================================ 进阶处理：
        /** 是否开启接口公用地址头自动拼接 【request/upload/download】 */
        openHttphead: true,
        /** 是否开启接口绿色通道，true：一定执行、false：等上个完毕才能执行 【request】 */
        openGreen: true,
        /** 是否延时显示请求中的loading弹框 【request】 */
        openWait: true,
        /** 是否开启接口请求错误信息提示弹框 【request/upload/download】 */
        openError: true,
        /** 超时时间，单位ms，默认：10秒 【request/upload/download】 */
        timeout: 10000,
        /** 服务端返回数据类型预处理 【request/upload】 */
        responseType: 'json',
    },

};