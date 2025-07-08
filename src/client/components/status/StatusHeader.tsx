import React from 'react';

interface StatusHeaderProps {
	sseConnected: boolean;
	loading: boolean;
	onRefresh: () => void;
}

const StatusHeader: React.FC<StatusHeaderProps> = ({ sseConnected, loading, onRefresh }) => {
	return (
		<div className="page-header">
			<h1 className="page-title">系統狀態</h1>
			<p className="page-subtitle">即時監控所有服務的運行狀態</p>
			<div className="header-actions">
				<div className="sse-status">
					<span className={`sse-indicator ${sseConnected ? 'connected' : 'disconnected'}`}>
						{sseConnected ? 'SSE 已連接' : 'SSE 未連接'}
					</span>
				</div>
				<button 
					className="btn-primary refresh-btn" 
					onClick={onRefresh}
					disabled={loading}
				>
					{loading ? '檢查中...' : '重新檢查'}
				</button>
			</div>
		</div>
	);
};

export default StatusHeader; 