/**
 * 默认配置 - Use environment variables for sensitive values
 */
module.exports = {
  tcbConfig: {
    env: process.env.TCB_ENV || 'mianshiya-test-xxx',
    secretId: process.env.TCB_SECRET_ID || '',
    secretKey: process.env.TCB_SECRET_KEY || '',
    credentials: require('../service/login/tcb_custom_login_key(mianshiya-test-xxx).json'),
  },
  redisConfig: {
    host: process.env.REDIS_HOST || 'localhost',
    port: process.env.REDIS_PORT || '6379',
    password: process.env.REDIS_PASSWORD || '',
  },
};
