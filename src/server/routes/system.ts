import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import si from 'systeminformation';

export interface SystemMetrics {
	cpu: {
		usage: number;
		load: number[];
		cores: Array<{
			core: number;
			load: number;
			speed: number;
			temperature?: number;
		}>;
		info: {
			manufacturer: string;
			brand: string;
			physicalCores: number;
			cores: number;
			speed: number;
		};
	};
	memory: {
		total: number;
		used: number;
		free: number;
		usage: number;
	};
	disk: {
		disks: Array<{
			device: string;
			type: string;
			name: string;
			size: number;
			used: number;
			available: number;
			usage: number;
			mount: string;
		}>;
	};
	timestamp: string;
}

// 全局變數存儲最新的系統指標
let currentSystemMetrics: SystemMetrics | null = null;
let systemMetricsInterval: NodeJS.Timeout | null = null;

// 初始化系統指標
async function initializeSystemMetrics() {
	try {
		// 獲取 CPU 使用率和核心資訊
		const cpuData = await si.currentLoad();
		const cpuInfo = await si.cpu();
		
		// 獲取記憶體使用率
		const memData = await si.mem();
		
		// 獲取磁碟使用率
		const diskData = await si.fsSize();
		
		// 嘗試獲取 CPU 溫度（如果支援的話）
		let cpuTemp: number | undefined = undefined;
		try {
			const tempData = await si.cpuTemperature();
			cpuTemp = tempData.main;
		} catch (error) {
			// 溫度獲取失敗，使用 undefined
		}
		
		currentSystemMetrics = {
			cpu: {
				usage: Math.round(cpuData.currentLoad),
				load: cpuData.cpus.map(cpu => Math.round(cpu.load)),
				cores: cpuData.cpus.map((cpu, index) => ({
					core: index + 1,
					load: Math.round(cpu.load),
					speed: 0, // CPU 核心沒有 speed 屬性，使用 0
					...(cpuTemp !== undefined ? { temperature: cpuTemp } : {})
				})),
				info: {
					manufacturer: cpuInfo.manufacturer,
					brand: cpuInfo.brand,
					physicalCores: cpuInfo.physicalCores,
					cores: cpuInfo.cores,
					speed: cpuInfo.speed
				}
			},
			memory: {
				total: memData.total,
				used: memData.used,
				free: memData.free,
				usage: Math.round((memData.used / memData.total) * 100)
			},
			disk: {
				disks: diskData.map(disk => ({
					device: disk.fs,
					type: disk.type,
					name: disk.fs,
					size: disk.size,
					used: disk.used,
					available: disk.available,
					usage: Math.round((disk.used / disk.size) * 100),
					mount: disk.mount
				}))
			},
			timestamp: new Date().toISOString()
		};

		console.log('系統指標初始化完成');
		console.log(`CPU: ${cpuInfo.brand} (${cpuInfo.cores} 核心)`);
	} catch (error) {
		console.error('初始化系統指標時發生錯誤:', error);
	}
}

// 更新系統指標
async function updateSystemMetrics() {
	try {
		// 獲取 CPU 使用率和核心資訊
		const cpuData = await si.currentLoad();
		const cpuInfo = await si.cpu();
		
		// 獲取記憶體使用率
		const memData = await si.mem();
		
		// 獲取磁碟使用率
		const diskData = await si.fsSize();
		
		// 嘗試獲取 CPU 溫度（如果支援的話）
		let cpuTemp: number | undefined = undefined;
		try {
			const tempData = await si.cpuTemperature();
			cpuTemp = tempData.main;
		} catch (error) {
			// 溫度獲取失敗，使用 undefined
		}
		
		currentSystemMetrics = {
			cpu: {
				usage: Math.round(cpuData.currentLoad),
				load: cpuData.cpus.map(cpu => Math.round(cpu.load)),
				cores: cpuData.cpus.map((cpu, index) => ({
					core: index + 1,
					load: Math.round(cpu.load),
					speed: 0, // CPU 核心沒有 speed 屬性，使用 0
					...(cpuTemp !== undefined ? { temperature: cpuTemp } : {})
				})),
				info: {
					manufacturer: cpuInfo.manufacturer,
					brand: cpuInfo.brand,
					physicalCores: cpuInfo.physicalCores,
					cores: cpuInfo.cores,
					speed: cpuInfo.speed
				}
			},
			memory: {
				total: memData.total,
				used: memData.used,
				free: memData.free,
				usage: Math.round((memData.used / memData.total) * 100)
			},
			disk: {
				disks: diskData.map(disk => ({
					device: disk.fs,
					type: disk.type,
					name: disk.fs,
					size: disk.size,
					used: disk.used,
					available: disk.available,
					usage: Math.round((disk.used / disk.size) * 100),
					mount: disk.mount
				}))
			},
			timestamp: new Date().toISOString()
		};
	} catch (error) {
		console.error('更新系統指標時發生錯誤:', error);
	}
}

// 啟動定時更新
function startSystemMetricsUpdate() {
	// 清除現有的定時器
	if (systemMetricsInterval) {
		clearInterval(systemMetricsInterval);
	}

	// 設定新的定時器，每 10 秒更新一次
	systemMetricsInterval = setInterval(updateSystemMetrics, 10000);
	console.log('系統指標定時更新已啟動 (每 10 秒)');
}

// 停止定時更新
function stopSystemMetricsUpdate() {
	if (systemMetricsInterval) {
		clearInterval(systemMetricsInterval);
		systemMetricsInterval = null;
		console.log('系統指標定時更新已停止');
	}
}

export default async function systemRoutes(fastify: FastifyInstance) {
	// 在路由註冊時初始化系統指標
	await initializeSystemMetrics();
	startSystemMetricsUpdate();

	// 在服務器關閉時清理
	fastify.addHook('onClose', () => {
		stopSystemMetricsUpdate();
	});

	// 取得當前系統資源使用率
	fastify.get('/system/metrics', async (request: FastifyRequest, reply: FastifyReply) => {
		try {
			if (!currentSystemMetrics) {
				// 如果沒有當前數據，立即獲取一次
				await updateSystemMetrics();
			}

			return reply.send(currentSystemMetrics);
		} catch (error) {
			fastify.log.error('獲取系統指標時發生錯誤:', error);
			return reply.status(500).send({ error: '無法獲取系統指標' });
		}
	});

	// Server-Sent Events 端點 - 每 10 秒推送系統資源使用率
	fastify.get('/system/metrics/sse', async (request: FastifyRequest, reply: FastifyReply) => {
		// 設定 SSE 相關 headers
		reply.raw.writeHead(200, {
			'Content-Type': 'text/event-stream',
			'Cache-Control': 'no-cache',
			'Connection': 'keep-alive',
			'Access-Control-Allow-Origin': '*',
			'Access-Control-Allow-Headers': 'Cache-Control'
		});

		// 發送初始連接訊息
		reply.raw.write('data: {"type":"connected","message":"系統監控 SSE 連接已建立"}\n\n');

		// 立即發送當前數據（如果有的話）
		if (currentSystemMetrics) {
			reply.raw.write(`data: ${JSON.stringify(currentSystemMetrics)}\n\n`);
		}

		// 設定定時器，每 10 秒發送系統資源使用率
		const intervalId = setInterval(async () => {
			try {
				// 使用全局存儲的最新數據
				if (currentSystemMetrics) {
					reply.raw.write(`data: ${JSON.stringify(currentSystemMetrics)}\n\n`);
				}
			} catch (error) {
				fastify.log.error('發送系統指標時發生錯誤:', error);
				// 發送錯誤訊息
				reply.raw.write(`data: ${JSON.stringify({ error: '無法獲取系統指標' })}\n\n`);
			}
		}, 10000); // 每 10 秒

		// 處理客戶端斷線
		request.raw.on('close', () => {
			clearInterval(intervalId);
			reply.raw.end();
		});

		// 處理錯誤
		request.raw.on('error', (err) => {
			fastify.log.error('系統監控 SSE 錯誤:', err);
			clearInterval(intervalId);
			reply.raw.end();
		});

		// 防止 Fastify 自動結束回應
		return reply;
	});
} 