import React from 'react';

import "../../../assets/css/login.css"

interface ErrorBannerProps {
  error: { message: string };
  onClose: () => void;
}

const ErrorBanner: React.FC<ErrorBannerProps> = ({ error, onClose }) => {
  return (
    <div className="error-banner">
      <p onClick={onClose}>{error.message}</p>
    </div>
  );
};

export default ErrorBanner;