import React from 'react';
import { Wind } from 'lucide-react';

function TodayDashboard({ 
  locationName, 
  currentAdvice, 
  currentRiskText, 
  currentColor,
  currentApi, 
  error,
  lastUpdated,
  dataSource,
  seniorAdvice
}) {
  // AC3 (Epic 3.0): 如果有错误（数据不可用），显示错误消息
  if (error) {
    return (
      <div className="upper-dashboard error-state">
        <div className="status-banner">
          <span className="location-tag">{locationName}</span>
          <h1 className="conclusion-text">{error}</h1>
        </div>
        <div className="error-visual">
          <Wind size={64} strokeWidth={1} className="error-icon-main" />
        </div>
      </div>
    );
  }

  return (
    <div className="upper-dashboard">
      <div className="status-banner">
        <div className="banner-top">
          <span className="location-tag">{locationName}</span>
          <div className="trust-info">
            <span className="update-time">{lastUpdated}</span>
            <span className="data-source">Source: {dataSource}</span>
          </div>
        </div>
        <h1 className="conclusion-text">
          Air quality is <span className={`risk-text-highlight ${currentColor}`}>{currentRiskText}</span>
        </h1>
      </div>

      <div className="risk-card">
        <div className="indicator-wrapper">
          <div className="risk-color-block"></div>
          <div className="aqi-display">
            <span className="aqi-value">{currentApi}</span>
            <span className="aqi-unit">AIR QUALITY LEVEL</span>
          </div>
        </div>

        <div className="risk-info">
          <div className="senior-advice-box">
            <span className="advice-label">Elderly Care Advice:</span>
            <div className="senior-advice-text">{seniorAdvice}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TodayDashboard;
