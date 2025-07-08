import React from 'react';

const Home: React.FC = () => {
	return (
		<div className="home-page">
			<div className="page-header">
				<h1 className="page-title">儀表板</h1>
				<p className="page-subtitle">歡迎使用 FastReact 管理系統</p>
			</div>

			<div className="dashboard-grid">
				{/* 統計卡片 */}
				<div className="stats-section">
					<div className="stat-card">
						<div className="stat-icon primary">
							<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path d="M22 12H18L15 21L9 3L6 12H2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
							</svg>
						</div>
						<div className="stat-content">
							<span className="stat-value">99.9%</span>
							<span className="stat-label">系統可用性</span>
						</div>
					</div>

					<div className="stat-card">
						<div className="stat-icon success">
							<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path d="M16 4H18A2 2 0 0 1 20 6V18A2 2 0 0 1 18 20H6A2 2 0 0 1 4 18V6A2 2 0 0 1 6 4H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
								<rect x="8" y="2" width="8" height="4" rx="1" ry="1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
							</svg>
						</div>
						<div className="stat-content">
							<span className="stat-value">1,247</span>
							<span className="stat-label">活躍用戶</span>
						</div>
					</div>

					<div className="stat-card">
						<div className="stat-icon warning">
							<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
							</svg>
						</div>
						<div className="stat-content">
							<span className="stat-value">2.3ms</span>
							<span className="stat-label">平均響應時間</span>
						</div>
					</div>

					<div className="stat-card">
						<div className="stat-icon accent">
							<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
								<path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
								<path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
							</svg>
						</div>
						<div className="stat-content">
							<span className="stat-value">156</span>
							<span className="stat-label">部署次數</span>
						</div>
					</div>
				</div>

				{/* 主要內容區域 */}
				<div className="main-content-section">
					<div className="content-card">
						<div className="card-header">
							<h2 className="card-title">專案概覽</h2>
							<div className="card-actions">
								<button className="btn-secondary">查看詳情</button>
							</div>
						</div>
						<div className="card-content">
							<div className="project-info">
								<div className="info-grid">
									<div className="info-item">
										<span className="info-label">專案名稱</span>
										<span className="info-value">FastReact 整合平台</span>
									</div>
									<div className="info-item">
										<span className="info-label">技術棧</span>
										<span className="info-value">React + Fastify + TypeScript</span>
									</div>
									<div className="info-item">
										<span className="info-label">部署環境</span>
										<span className="info-value">Production</span>
									</div>
									<div className="info-item">
										<span className="info-label">最後更新</span>
										<span className="info-value">2024-01-15 14:30</span>
									</div>
								</div>
							</div>
						</div>
					</div>

					<div className="content-card">
						<div className="card-header">
							<h2 className="card-title">系統性能</h2>
						</div>
						<div className="card-content">
							<div className="performance-chart">
								<div className="chart-container">
									<div className="chart-bar" style={{ height: '60%' }}>
										<span className="chart-label">CPU</span>
									</div>
									<div className="chart-bar" style={{ height: '45%' }}>
										<span className="chart-label">RAM</span>
									</div>
									<div className="chart-bar" style={{ height: '30%' }}>
										<span className="chart-label">Disk</span>
									</div>
									<div className="chart-bar" style={{ height: '75%' }}>
										<span className="chart-label">Network</span>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>

				{/* 快速操作區域 */}
				<div className="quick-actions-section">
					<div className="content-card">
						<div className="card-header">
							<h2 className="card-title">快速操作</h2>
						</div>
						<div className="card-content">
							<div className="action-grid">
								<button className="action-item">
									<div className="action-icon">
										<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
											<path d="M14 2H6A2 2 0 0 0 4 4V20A2 2 0 0 0 6 22H18A2 2 0 0 0 20 20V8L14 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
											<polyline points="14,2 14,8 20,8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
										</svg>
									</div>
									<span className="action-text">新建專案</span>
								</button>
								<button className="action-item">
									<div className="action-icon">
										<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
											<path d="M21 15A2 2 0 0 1 19 17H7L4 20V5A2 2 0 0 1 6 3H19A2 2 0 0 1 21 5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
										</svg>
									</div>
									<span className="action-text">查看日誌</span>
								</button>
								<button className="action-item">
									<div className="action-icon">
										<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
											<path d="M12 20H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
											<path d="M16.5 3.5A2.121 2.121 0 0 1 18 5A2.121 2.121 0 0 1 16.5 6.5A2.121 2.121 0 0 1 15 5A2.121 2.121 0 0 1 16.5 3.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
											<path d="M12 20V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
											<path d="M6 10L9 13L15 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
										</svg>
									</div>
									<span className="action-text">部署應用</span>
								</button>
								<button className="action-item">
									<div className="action-icon">
										<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
											<path d="M10.29 3.86L1.82 18A2 2 0 0 0 3.64 21H20.36A2 2 0 0 0 22.18 18L13.71 3.86A2 2 0 0 0 10.29 3.86Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
											<line x1="12" y1="9" x2="12" y2="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
											<line x1="12" y1="17" x2="12.01" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
										</svg>
									</div>
									<span className="action-text">系統設定</span>
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Home; 