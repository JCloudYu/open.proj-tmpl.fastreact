import React, { useState, useEffect, useRef } from 'react';

interface SystemMetrics {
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

const Sidebar: React.FC = () => {
	const [systemMetrics, setSystemMetrics] = useState<SystemMetrics | null>(null);
	const [sseConnected, setSseConnected] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [showDiskDetails, setShowDiskDetails] = useState(false);
	const [showCpuDetails, setShowCpuDetails] = useState(false);
	const sseRef = useRef<EventSource | null>(null);

	// 格式化記憶體大小
	const formatMemorySize = (bytes: number): string => {
		const gb = bytes / (1024 * 1024 * 1024);
		return `${gb.toFixed(1)} GB`;
	};

	// 格式化磁碟大小
	const formatDiskSize = (bytes: number): string => {
		if (bytes >= 1024 * 1024 * 1024 * 1024) {
			return `${(bytes / (1024 * 1024 * 1024 * 1024)).toFixed(1)} TB`;
		} else if (bytes >= 1024 * 1024 * 1024) {
			return `${(bytes / (1024 * 1024 * 1024)).toFixed(1)} GB`;
		} else if (bytes >= 1024 * 1024) {
			return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
		} else {
			return `${(bytes / 1024).toFixed(1)} KB`;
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
			const eventSource = new EventSource('/api/system/metrics/sse');
			sseRef.current = eventSource;

			// 連接建立時
			eventSource.onopen = () => {
				console.log('系統監控 SSE 連接已建立');
				setSseConnected(true);
				setError(null);
			};

			// 接收數據
			eventSource.onmessage = (event) => {
				try {
					const data = JSON.parse(event.data);
					
					// 處理連接確認訊息
					if (data.type === 'connected') {
						console.log('系統監控 SSE 連接確認:', data.message);
						return;
					}
					
					// 處理錯誤訊息
					if (data.error) {
						console.error('系統監控錯誤:', data.error);
						setError(data.error);
						return;
					}
					
					// 處理系統指標數據
					if (data.cpu && data.memory && data.disk && data.timestamp) {
						setSystemMetrics(data);
					}
				} catch (err) {
					console.error('解析系統監控數據時發生錯誤:', err);
				}
			};

			// 處理錯誤
			eventSource.onerror = (error) => {
				console.error('系統監控 SSE 連接錯誤:', error);
				setSseConnected(false);
				setError('系統監控連接失敗');
				eventSource.close();
				sseRef.current = null;
			};

		} catch (err) {
			console.error('建立系統監控 SSE 連接時發生錯誤:', err);
			setError('無法建立系統監控連接');
			setSseConnected(false);
		}
	};

	// 關閉 SSE 連接
	const disconnectSSE = () => {
		if (sseRef.current) {
			console.log('關閉系統監控 SSE 連接');
			sseRef.current.close();
			sseRef.current = null;
			setSseConnected(false);
		}
	};

	useEffect(() => {
		// 建立 SSE 連接
		connectSSE();
		
		// 組件卸載時清理
		return () => {
			disconnectSSE();
		};
	}, []);

	// 獲取進度條顏色
	const getProgressColor = (percentage: number): string => {
		if (percentage >= 80) return 'bg-red-500';
		if (percentage >= 60) return 'bg-yellow-500';
		return 'bg-green-500';
	};

	// 獲取磁碟類型圖標
	const getDiskIcon = (type: string) => {
		switch (type.toLowerCase()) {
			case 'apfs':
			case 'hfs':
			case 'ext4':
			case 'ntfs':
			case 'fat32':
				return (
					<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
						<rect x="2" y="2" width="20" height="20" rx="2" stroke="currentColor" strokeWidth="2"/>
						<path d="M2 12H22" stroke="currentColor" strokeWidth="2"/>
						<path d="M12 2V22" stroke="currentColor" strokeWidth="2"/>
					</svg>
				);
			default:
				return (
					<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
						<circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
						<path d="M12 2V22" stroke="currentColor" strokeWidth="2"/>
						<path d="M2 12H22" stroke="currentColor" strokeWidth="2"/>
					</svg>
				);
		}
	};

	return (
		<aside className="sidebar">
			<div className="sidebar-content">
				<div className="sidebar-section">
					<h3 className="section-title">快速操作</h3>
					<div className="quick-actions">
						<button className="action-btn primary">
							<span className="action-icon">
								<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
									<path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
								</svg>
							</span>
							新建專案
						</button>
						<button className="action-btn secondary">
							<span className="action-icon">
								<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
									<path d="M21 15A2 2 0 0 1 19 17H7L4 20V5A2 2 0 0 1 6 3H19A2 2 0 0 1 21 5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
								</svg>
							</span>
							查看日誌
						</button>
						<button className="action-btn secondary">
							<span className="action-icon">
								<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
									<path d="M10.29 3.86L1.82 18A2 2 0 0 0 3.64 21H20.36A2 2 0 0 0 22.18 18L13.71 3.86A2 2 0 0 0 10.29 3.86Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
									<line x1="12" y1="9" x2="12" y2="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
									<line x1="12" y1="17" x2="12.01" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
								</svg>
							</span>
							系統設定
						</button>
					</div>
				</div>

				<div className="sidebar-section">
					<h3 className="section-title">系統資訊</h3>
					<div className="system-info">
						{/* SSE 連接狀態指示器 */}
						<div className="sse-status-indicator">
							<span className={`sse-dot ${sseConnected ? 'connected' : 'disconnected'}`}></span>
							<span className="sse-text">
								{sseConnected ? '實時監控已連接' : '實時監控未連接'}
							</span>
						</div>

						{/* 錯誤訊息 */}
						{error && (
							<div className="error-message">
								<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
									<circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
									<line x1="15" y1="9" x2="9" y2="15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
									<line x1="9" y1="9" x2="15" y2="15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
								</svg>
								<span>{error}</span>
							</div>
						)}

						{/* CPU 使用率 summary/詳細切換 */}
						<div className="info-item">
							<div className="cpu-header">
								<span className="info-label">CPU 使用率</span>
								<button 
									className="toggle-disk-btn"
									onClick={() => setShowCpuDetails(!showCpuDetails)}
								>
									{showCpuDetails ? '隱藏詳情' : '顯示詳情'}
								</button>
							</div>

							{/* summary 模式 */}
							{!showCpuDetails && systemMetrics?.cpu && (
								<div className="cpu-summary">
									<div className="cpu-summary-overall">
										<span className="cpu-summary-label">Overall</span>
										<div className="progress-bar">
											<div 
												className={`progress-fill ${getProgressColor(systemMetrics.cpu.usage)}`} 
												style={{ width: `${systemMetrics.cpu.usage}%` }}
											></div>
										</div>
										<span className="cpu-summary-usage">{systemMetrics.cpu.usage}%</span>
									</div>
									<div className="cpu-summary-list">
										{systemMetrics.cpu.cores.map(core => (
											<div key={core.core} className="cpu-summary-item">
												<span className="cpu-summary-name">核心 {core.core}</span>
												<div className="progress-bar">
													<div 
														className={`progress-fill ${getProgressColor(core.load)}`} 
														style={{ width: `${core.load}%` }}
													></div>
												</div>
												<span className="cpu-summary-usage">{core.load}%</span>
												<span className="cpu-summary-temp">{core.temperature !== undefined ? `${core.temperature}°C` : '-'}</span>
											</div>
										))}
									</div>
								</div>
							)}

							{/* 詳細模式 */}
							{showCpuDetails && systemMetrics?.cpu && (
								<div className="cpu-details">
									{systemMetrics.cpu.info && (
										<div className="cpu-info-block">
											<span className="cpu-brand">{systemMetrics.cpu.info.brand}</span>
											<span className="cpu-cores">物理核心：{systemMetrics.cpu.info.physicalCores}，總核心：{systemMetrics.cpu.info.cores}</span>
											<span className="cpu-speed">主頻：{systemMetrics.cpu.info.speed} GHz</span>
										</div>
									)}
									<div className="cpu-cores-list">
										{systemMetrics.cpu.cores.map(core => (
											<div key={core.core} className="cpu-core-item">
												<span className="core-label">核心 {core.core}</span>
												<div className="progress-bar">
													<div 
														className={`progress-fill ${getProgressColor(core.load)}`} 
														style={{ width: `${core.load}%` }}
													></div>
												</div>
												<span className="core-value">{core.load}%</span>
												<span className="core-temp">溫度: {core.temperature !== undefined ? `${core.temperature}°C` : '-'}</span>
											</div>
										))}
									</div>
								</div>
							)}
						</div>

						{/* 記憶體使用率 */}
						<div className="info-item">
							<span className="info-label">記憶體使用</span>
							<div className="progress-bar">
								<div 
									className={`progress-fill ${getProgressColor(systemMetrics?.memory.usage || 0)}`} 
									style={{ width: `${systemMetrics?.memory.usage || 0}%` }}
								></div>
							</div>
							<span className="info-value">
								{systemMetrics ? `${systemMetrics.memory.usage}% (${formatMemorySize(systemMetrics.memory.used)} / ${formatMemorySize(systemMetrics.memory.total)})` : '0%'}
							</span>
						</div>

						{/* 磁碟使用率 */}
						<div className="info-item">
							<div className="disk-header">
								<span className="info-label">磁碟空間</span>
								<button 
									className="toggle-disk-btn"
									onClick={() => setShowDiskDetails(!showDiskDetails)}
								>
									{showDiskDetails ? '隱藏詳情' : '顯示詳情'}
								</button>
							</div>
							
							{/* 磁碟詳情 */}
							{showDiskDetails && systemMetrics?.disk.disks && (
								<div className="disk-details">
									{systemMetrics.disk.disks.map((disk, index) => (
										<div key={index} className="disk-item">
											<div className="disk-info">
												<div className="disk-icon">
													{getDiskIcon(disk.type)}
												</div>
												<div className="disk-name">
													<span className="disk-device">{disk.device}</span>
													<span className="disk-mount">{disk.mount}</span>
													<span className="disk-type">{disk.type}</span>
												</div>
											</div>
											<div className="disk-usage">
												<div className="progress-bar">
													<div 
														className={`progress-fill ${getProgressColor(disk.usage)}`} 
														style={{ width: `${disk.usage}%` }}
													></div>
												</div>
												<span className="disk-usage-text">
													{disk.usage}% ({formatDiskSize(disk.used)} / {formatDiskSize(disk.size)})
												</span>
											</div>
										</div>
									))}
								</div>
							)}
							
							{/* 簡化磁碟顯示 */}
							{!showDiskDetails && systemMetrics?.disk.disks && (
								<div className="disk-summary">
									{systemMetrics.disk.disks.map((disk, index) => (
										<div key={index} className="disk-summary-item">
											<span className="disk-summary-name">{disk.device}</span>
											<div className="progress-bar">
												<div 
													className={`progress-fill ${getProgressColor(disk.usage)}`} 
													style={{ width: `${disk.usage}%` }}
												></div>
											</div>
											<span className="disk-summary-usage">{disk.usage}%</span>
										</div>
									))}
								</div>
							)}
						</div>

						{/* 最後更新時間 */}
						{systemMetrics && (
							<div className="last-update">
								<span className="update-text">
									最後更新: {new Date(systemMetrics.timestamp).toLocaleTimeString('zh-TW')}
								</span>
							</div>
						)}
					</div>
				</div>

				<div className="sidebar-section">
					<h3 className="section-title">最近活動</h3>
					<div className="recent-activity">
						<div className="activity-item">
							<div className="activity-icon success">
								<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
									<path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
								</svg>
							</div>
							<div className="activity-content">
								<span className="activity-text">專案部署成功</span>
								<span className="activity-time">2 分鐘前</span>
							</div>
						</div>
						<div className="activity-item">
							<div className="activity-icon info">
								<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
									<circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
									<path d="M12 16V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
									<path d="M12 8H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
								</svg>
							</div>
							<div className="activity-content">
								<span className="activity-text">系統更新完成</span>
								<span className="activity-time">15 分鐘前</span>
							</div>
						</div>
						<div className="activity-item">
							<div className="activity-icon warning">
								<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
									<path d="M10.29 3.86L1.82 18A2 2 0 0 0 3.64 21H20.36A2 2 0 0 0 22.18 18L13.71 3.86A2 2 0 0 0 10.29 3.86Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
									<line x1="12" y1="9" x2="12" y2="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
									<line x1="12" y1="17" x2="12.01" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
								</svg>
							</div>
							<div className="activity-content">
								<span className="activity-text">記憶體使用率偏高</span>
								<span className="activity-time">1 小時前</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</aside>
	);
};

export default Sidebar; 