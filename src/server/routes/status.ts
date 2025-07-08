import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';

export interface StatusResponse {
	status: string;
	timestamp: string;
	uptime: number;
	environment: string;
}

export interface TimeResponse {
	timestamp: string;
	timezone: string;
	formatted: string;
}

// 全局變數存儲最新的時間數據
let currentTimeData: TimeResponse | null = null;
let timeUpdateInterval: NodeJS.Timeout | null = null;

// 更新時間數據
function updateTimeData() {
	const now = new Date();
	currentTimeData = {
		timestamp: now.toISOString(),
		timezone: 'Asia/Taipei',
		formatted: now.toLocaleString('zh-TW', { timeZone: 'Asia/Taipei' })
	};
}

// 啟動時間更新
function startTimeUpdate() {
	// 清除現有的定時器
	if (timeUpdateInterval) {
		clearInterval(timeUpdateInterval);
	}

	// 立即更新一次
	updateTimeData();

	// 設定新的定時器，每秒更新一次
	timeUpdateInterval = setInterval(updateTimeData, 1000);
	console.log('時間更新已啟動 (每秒)');
}

// 停止時間更新
function stopTimeUpdate() {
	if (timeUpdateInterval) {
		clearInterval(timeUpdateInterval);
		timeUpdateInterval = null;
		console.log('時間更新已停止');
	}
}

export default async function statusRoutes(fastify: FastifyInstance) {
	// 在路由註冊時啟動時間更新
	startTimeUpdate();

	// 在服務器關閉時清理
	fastify.addHook('onClose', () => {
		stopTimeUpdate();
	});

	// 取得伺服器狀態
	fastify.get('/status', async (request: FastifyRequest, reply: FastifyReply) => {
		const response: StatusResponse = {
			status: 'ok',
			timestamp: new Date().toISOString(),
			uptime: process.uptime(),
			environment: process.env.NODE_ENV || 'development'
		};

		return reply.send(response);
	});

	// 取得當前時間
	fastify.get('/time', async (request: FastifyRequest, reply: FastifyReply) => {
		// 如果沒有當前時間數據，立即更新一次
		if (!currentTimeData) {
			updateTimeData();
		}

		return reply.send(currentTimeData);
	});

	// Server-Sent Events 端點 - 持續推送時間更新
	fastify.get('/time/sse', async (request: FastifyRequest, reply: FastifyReply) => {
		// 設定 SSE 相關 headers
		reply.raw.writeHead(200, {
			'Content-Type': 'text/event-stream',
			'Cache-Control': 'no-cache',
			'Connection': 'keep-alive',
			'Access-Control-Allow-Origin': '*',
			'Access-Control-Allow-Headers': 'Cache-Control'
		});

		// 發送初始連接訊息
		reply.raw.write('data: {"type":"connected","message":"SSE 連接已建立"}\n\n');

		// 立即發送當前時間數據（如果有的話）
		if (currentTimeData) {
			reply.raw.write(`data: ${JSON.stringify(currentTimeData)}\n\n`);
		}

		// 設定定時器，每秒發送時間更新
		const intervalId = setInterval(() => {
			// 使用全局存儲的最新時間數據
			if (currentTimeData) {
				reply.raw.write(`data: ${JSON.stringify(currentTimeData)}\n\n`);
			}
		}, 1000);

		// 處理客戶端斷線
		request.raw.on('close', () => {
			clearInterval(intervalId);
			reply.raw.end();
		});

		// 處理錯誤
		request.raw.on('error', (err) => {
			fastify.log.error('SSE 錯誤:', err);
			clearInterval(intervalId);
			reply.raw.end();
		});

		// 防止 Fastify 自動結束回應
		return reply;
	});
} 