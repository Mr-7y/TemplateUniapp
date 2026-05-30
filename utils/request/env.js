const ENV_BASE_URL = {
	development: 'https://b.netework.ddup.club/api',
	production: 'https://b.netework.ddup.club/api',
	//更换接口地址头部，就可以更换线上线下环境
}

const env = process.env.NODE_ENV || 'development'

export const BASE_URL = ENV_BASE_URL[env] // 后台根域名
export const API_URL = ENV_BASE_URL[env] // 后台接口域名