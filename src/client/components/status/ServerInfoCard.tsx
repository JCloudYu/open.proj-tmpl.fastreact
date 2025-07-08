import React from 'react';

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

interface ServerInfoCardProps {
	serverStatus: ServerStatus | null;
	serverTime: ServerTime | null;
	sseConnected: boolean;
	formatUptime: (seconds: number) => string;
}

const ServerInfoCard: React.FC<ServerInfoCardProps> = ({ 
	serverStatus, 
	serverTime, 
	sseConnected, 
	formatUptime 
}) => {
	if (!serverStatus) {
		return null;
	}

	return (
		<div className="server-info-section">
			<div className="server-info-grid">
				<div className="info-card">
					<h3 className="info-title">伺服器狀態</h3>
					<div className="info-content">
						<div className="info-item">
							<span className="info-label">狀態:</span>
							<span className={`info-value status-${serverStatus.status}`}>
								{serverStatus.status === 'ok' ? '正常' : serverStatus.status}
							</span>
						</div>
						<div className="info-item">
							<span className="info-label">環境:</span>
							<span className="info-value">{serverStatus.environment}</span>
						</div>
						<div className="info-item">
							<span className="info-label">運行時間:</span>
							<span className="info-value">{formatUptime(serverStatus.uptime)}</span>
						</div>
						<div className="info-item">
							<span className="info-label">最後更新:</span>
							<span className="info-value">
								{new Date(serverStatus.timestamp).toLocaleString('zh-TW')}
							</span>
						</div>
					</div>
				</div>

				<div className="info-card">
					<h3 className="info-title">伺服器時間 (SSE 實時)</h3>
					<div className="info-content">
						<div className="info-item">
							<span className="info-label">當前時間:</span>
							<span className="info-value">
								{serverTime ? serverTime.formatted : '等待連接...'}
							</span>
						</div>
						<div className="info-item">
							<span className="info-label">時區:</span>
							<span className="info-value">
								{serverTime ? serverTime.timezone : '未知'}
							</span>
						</div>
						<div className="info-item">
							<span className="info-label">ISO 時間:</span>
							<span className="info-value">
								{serverTime ? new Date(serverTime.timestamp).toLocaleString('zh-TW') : '未知'}
							</span>
						</div>
						<div className="info-item">
							<span className="info-label">SSE 狀態:</span>
							<span className={`info-value ${sseConnected ? 'status-ok' : 'status-error'}`}>
								{sseConnected ? '已連接' : '未連接'}
							</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ServerInfoCard; 