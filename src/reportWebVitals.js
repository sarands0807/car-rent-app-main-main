const reportWebVitals = (onPerfEntry) => {
  if (onPerfEntry && onPerfEntry instanceof Function) {
    // Simple performance reporting without external dependencies
    if ('web-vital' in window) {
      // Use browser's native performance API
      const perfData = window.performance.timing;
      const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
      onPerfEntry({
        name: 'page-load-time',
        value: pageLoadTime,
      });
    }
  }
};

export default reportWebVitals;