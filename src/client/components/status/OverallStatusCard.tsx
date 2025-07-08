import React from 'react';

interface OverallStatusCardProps {
	status: 'healthy' | 'warning' | 'critical';
}

const OverallStatusCard: React.FC<OverallStatusCardProps> = ({ status }) => {
	const getStatusIcon = (status: string) => {
		switch (status) {
			case 'online':
				return (
					<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
						<circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
						<path d="M8 12L11 15L16 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
					</svg>
				);
			case 'warning':
				return (
					<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path d="M10.29 3.86L1.82 18A2 2 0 0 0 3.64 21H20.36A2 2 0 0 0 22.18 18L13.71 3.86A2 2 0 0 0 10.29 3.86Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
						<line x1="12" y1="9" x2="12" y2="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
						<line x1="12" y1="17" x2="12.01" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
					</svg>
				);
			case 'offline':
				return (
					<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
						<circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
						<line x1="15" y1="9" x2="9" y2="15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
						<line x1="9" y1="9" x2="15" y2="15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
					</svg>
				);
			default:
				return null;
		}
	};

	const getStatusInfo = () => {
		switch (status) {
			case 'healthy':
				return {
					title: '系統運行正常',
					description: '所有服務都在正常運行中',
					iconStatus: 'online'
				};
			case 'warning':
				return {
					title: '系統部分異常',
					description: '部分服務出現警告，但不影響整體運行',
					iconStatus: 'warning'
				};
			case 'critical':
				return {
					title: '系統嚴重故障',
					description: '關鍵服務離線，請立即檢查',
					iconStatus: 'offline'
				};
			default:
				return {
					title: '狀態未知',
					description: '無法確定系統狀態',
					iconStatus: 'offline'
				};
		}
	};

	const statusInfo = getStatusInfo();

	return (
		<div className="overall-status-section">
			<div className="overall-status-card">
				<div className={`status-indicator ${status}`}>
					{getStatusIcon(statusInfo.iconStatus)}
				</div>
				<div className="status-content">
					<h2 className="status-title">{statusInfo.title}</h2>
					<p className="status-description">{statusInfo.description}</p>
				</div>
			</div>
		</div>
	);
};

export default OverallStatusCard; 