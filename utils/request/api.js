/**
 * 接口列表文件
 */
// auth: true, 是否登录
export default {
	index: {
		index:{
			url:"/index.php/index",
			auth: false,
			method: 'GET',
		},
		picList:{
			url:"/index/test",
			auth:true,
			method: 'GET',
		},
	}
}