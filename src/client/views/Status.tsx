import React, { useState, useEffect, useRef } from 'react';
import {
	OverallStatusCard,
	ServiceCard,
	ServerInfoCard,
	ErrorMessage,
	StatusHeader
} from '../components/status';

interface SystemStatus {
	name: string;
	status: 'online' | 'offline' | 'warning';
	uptime: string;
	responseTime: number;
	lastCheck: string;
}

interface ServerStatus {
	status: string;
	timestamp: string;
	uptime: number;
	environment: string;
}

interface ServerTime {
	timestamp: string;
	timezone: string;
	formatted: string;
}

const Status: React.FC = () => {
	const [systemStatuses, setSystemStatuses] = useState<SystemStatus[]>([]);
	const [serverStatus, setServerStatus] = useState<ServerStatus | null>(null);
	const [serverTime, setServerTime] = useState<ServerTime | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [sseConnected, setSseConnected] = useState(false);
	
	// 使用 useRef 來存儲 SSE 連接，以便在組件卸載時關閉
	const sseRef = useRef<EventSource | null>(null);

	// 格式化運行時間
	const formatUptime = (seconds: number): string => {
		const days = Math.floor(seconds / 86400);
		const hours = Math.floor((seconds % 86400) / 3600);
		const minutes = Math.floor((seconds % 3600) / 60);
		
		if (days > 0) {
			return `${days}天 ${hours}小時 ${minutes}分鐘`;
		} else if (hours > 0) {
			return `${hours}小時 ${minutes}分鐘`;
		} else {
			return `${minutes}分鐘`;
		}
	};

	// 建立 SSE 連接
	const connectSSE = () => {
		try {
			// 關閉現有的連接
			if (sseRef.current) {
				sseRef.current.close();
			}

			// 建立新的 SSE 連接
			const eventSource = new EventSource('/api/time/sse');
			sseRef.current = eventSource;

			// 連接建立時
			eventSource.onopen = () => {
				console.log('SSE 連接已建立');
				setSseConnected(true);
				setError(null);
			};

			// 接收數據
			eventSource.onmessage = (event) => {
				try {
					const data = JSON.parse(event.data);
					
					// 處理連接確認訊息
					if (data.type === 'connected') {
						console.log('SSE 連接確認:', data.message);
						return;
					}
					
					// 處理時間數據
					if (data.timestamp && data.timezone && data.formatted) {
						setServerTime(data);
					}
				} catch (err) {
					console.error('解析 SSE 數據時發生錯誤:', err);
				}
			};

			// 處理錯誤
			eventSource.onerror = (error) => {
				console.error('SSE 連接錯誤:', error);
				setSseConnected(false);
				setError('SSE 連接失敗，無法接收實時時間更新');
				eventSource.close();
				sseRef.current = null;
			};

		} catch (err) {
			console.error('建立 SSE 連接時發生錯誤:', err);
			setError('無法建立 SSE 連接');
			setSseConnected(false);
		}
	};

	// 關閉 SSE 連接
	const disconnectSSE = () => {
		if (sseRef.current) {
			console.log('關閉 SSE 連接');
			sseRef.current.close();
			sseRef.current = null;
			setSseConnected(false);
		}
	};

	// 檢查服務狀態
	const checkServiceStatus = async (): Promise<void> => {
		setLoading(true);
		setError(null);

		try {
			// 檢查 server status
			const statusStart = Date.now();
			const statusResponse = await fetch('/api/status');
			const statusTime = Date.now() - statusStart;
			
			if (!statusResponse.ok) {
				throw new Error(`Server status 檢查失敗: ${statusResponse.status}`);
			}
			
			const statusData: ServerStatus = await statusResponse.json();
			setServerStatus(statusData);

			// 更新系統狀態列表
			const now = new Date().toLocaleString('zh-TW');
			const newSystemStatuses: SystemStatus[] = [
				{
					name: '後端 API 服務',
					status: statusData.status === 'ok' ? 'online' : 'offline',
					uptime: formatUptime(statusData.uptime),
					responseTime: statusTime,
					lastCheck: now
				},
				{
					name: '時間服務 (SSE)',
					status: sseConnected ? 'online' : 'offline',
					uptime: formatUptime(statusData.uptime),
					responseTime: 0, // SSE 是持續連接，不需要響應時間
					lastCheck: now
				},
				{
					name: '前端服務',
					status: 'online',
					uptime: '運行中',
					responseTime: 0,
					lastCheck: now
				}
			];

			setSystemStatuses(newSystemStatuses);

		} catch (err) {
			console.error('檢查服務狀態時發生錯誤:', err);
			setError(err instanceof Error ? err.message : '未知錯誤');
			
			// 設置錯誤狀態
			const now = new Date().toLocaleString('zh-TW');
			setSystemStatuses([
				{
					name: '後端 API 服務',
					status: 'offline',
					uptime: '無法取得',
					responseTime: 0,
					lastCheck: now
				},
				{
					name: '時間服務 (SSE)',
					status: 'offline',
					uptime: '無法取得',
					responseTime: 0,
					lastCheck: now
				},
				{
					name: '前端服務',
					status: 'online',
					uptime: '運行中',
					responseTime: 0,
					lastCheck: now
				}
			]);
		} finally {
			setLoading(false);
		}
	};

	// 重新檢查按鈕處理
	const handleRefresh = () => {
		checkServiceStatus();
		// 重新建立 SSE 連接
		connectSSE();
	};

	useEffect(() => {
		// 初始檢查服務狀態
		checkServiceStatus();
		
		// 建立 SSE 連接
		connectSSE();
		
		// 每 30 秒自動檢查服務狀態（不包括 SSE，因為 SSE 是持續連接）
		const interval = setInterval(checkServiceStatus, 30000);
		
		// 組件卸載時清理
		return () => {
			clearInterval(interval);
			disconnectSSE();
		};
	}, []);

	// 監聽 SSE 連接狀態變化，更新系統狀態
	useEffect(() => {
		checkServiceStatus();
	}, [sseConnected]);

	const [overallStatus, setOverallStatus] = useState<'healthy' | 'warning' | 'critical'>('healthy');

	useEffect(() => {
		const hasWarning = systemStatuses.some(system => system.status === 'warning');
		const hasOffline = systemStatuses.some(system => system.status === 'offline');
		
		if (hasOffline) {
			setOverallStatus('critical');
		} else if (hasWarning) {
			setOverallStatus('warning');
		} else {
			setOverallStatus('healthy');
		}
	}, [systemStatuses]);

	return (
		<div className="status-page">
			<StatusHeader 
				sseConnected={sseConnected}
				loading={loading}
				onRefresh={handleRefresh}
			/>

			<ErrorMessage error={error} />

			<OverallStatusCard status={overallStatus} />

			{/* 服務狀態網格 */}
			<div className="services-grid">
				{systemStatuses.map((system, index) => (
					<ServiceCard
						key={index}
						system={system}
						loading={loading}
						onRefresh={handleRefresh}
					/>
				))}
			</div>

			<ServerInfoCard
				serverStatus={serverStatus}
				serverTime={serverTime}
				sseConnected={sseConnected}
				formatUptime={formatUptime}
			/>
		</div>
	);
};

export default Status; 