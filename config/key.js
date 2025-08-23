if (process.env.NODE_ENV === 'production'){
    module.exports = require('./prd'); //운영환경 설정파일
}else{
    module.exports = require('./dev'); //개발환경 설정파일
}