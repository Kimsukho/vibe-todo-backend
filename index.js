const path = require('path');
const fs = require('fs');

// .env 파일 경로 확인
const envPath = path.resolve(__dirname, '.env');
console.log('🔍 .env 파일 경로:', envPath);
console.log('📁 .env 파일 존재 여부:', fs.existsSync(envPath));

// dotenv 로드
const result = require('dotenv').config({ path: envPath });

if (result.error) {
	console.error('❌ 환경변수 파일 로드 오류:', result.error);
} else {
	console.log('✅ 환경변수 파일 로드 성공');
	if (result.parsed) {
		console.log('📋 로드된 환경변수:', Object.keys(result.parsed));
	}
}

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// 몽고디비 환경변수 확인 및 로드
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/todo';

// 디버깅: 환경변수 확인
console.log('\n🔍 환경변수 확인:');
console.log('process.env.MONGODB_URI 존재:', !!process.env.MONGODB_URI);
if (process.env.MONGODB_URI) {
	console.log('✅ 환경변수에서 MongoDB URI를 읽었습니다.');
	console.log('MONGODB_URI:', process.env.MONGODB_URI.substring(0, 40) + '...');
} else {
	console.log('⚠️ 환경변수가 없어 기본값을 사용합니다.');
	console.log('사용할 URI:', MONGODB_URI);
}
console.log('');

// 기본 CORS 설정
app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
	res.json({ ok: true });
});

app.use('/todos', require('./routes/todos'));

mongoose.connect(MONGODB_URI, {
	useNewUrlParser: true,
	useUnifiedTopology: true,
}).then(() => {
	console.log('몽고디비 연결 성공', mongoose.connection.host);
	app.listen(PORT, () => {
		console.log(`서버가 ${PORT} 포트에서 실행되고 있습니다.`);
	});
}).catch((err) => {
	console.error('MongoDB 연결 실패:', err.message);
	process.exit(1);
});