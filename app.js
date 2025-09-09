// Dashboard Application State Management (Zustand-like)
class DashboardStore {
  constructor() {
    this.state = {
      theme: 'light',
      currentView: 'overview',
      data: {
        sample_sales_data: [],
        user_analytics: [],
        financial_metrics: [],
        product_performance: []
      },
      filteredData: {},
      filters: {
        startDate: '',
        endDate: '',
        categories: [],
        searchTerm: '',
        minValue: '',
        maxValue: ''
      },
      charts: {},
      realTimeEnabled: true,
      lastUpdate: new Date()
    };
    
    this.listeners = [];
    this.initializeData();
    this.startRealTimeUpdates();
  }
  
  setState(newState) {
    this.state = { ...this.state, ...newState };
    this.listeners.forEach(listener => listener(this.state));
  }
  
  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }
  
  initializeData() {
    // Sample data from the provided JSON
    this.state.data.sample_sales_data = [
      {"date": "2024-01-01", "sales": 12000, "region": "North", "product": "Software", "category": "Technology"},
      {"date": "2024-01-02", "sales": 15000, "region": "South", "product": "Hardware", "category": "Technology"},
      {"date": "2024-01-03", "sales": 8000, "region": "East", "product": "Services", "category": "Consulting"},
      {"date": "2024-01-04", "sales": 22000, "region": "West", "product": "Software", "category": "Technology"},
      {"date": "2024-01-05", "sales": 18000, "region": "North", "product": "Hardware", "category": "Technology"},
      {"date": "2024-01-06", "sales": 14000, "region": "South", "product": "Services", "category": "Consulting"},
      {"date": "2024-01-07", "sales": 25000, "region": "East", "product": "Software", "category": "Technology"},
      {"date": "2024-01-08", "sales": 19000, "region": "West", "product": "Hardware", "category": "Technology"},
      {"date": "2024-01-09", "sales": 11000, "region": "North", "product": "Services", "category": "Consulting"},
      {"date": "2024-01-10", "sales": 28000, "region": "South", "product": "Software", "category": "Technology"}
    ];
    
    this.state.data.user_analytics = [
      {"timestamp": "2024-01-01T08:00:00Z", "activeUsers": 1250, "newUsers": 45, "pageViews": 8500, "userType": "Premium"},
      {"timestamp": "2024-01-01T09:00:00Z", "activeUsers": 1450, "newUsers": 62, "pageViews": 9200, "userType": "Free"},
      {"timestamp": "2024-01-01T10:00:00Z", "activeUsers": 1680, "newUsers": 38, "pageViews": 10100, "userType": "Premium"},
      {"timestamp": "2024-01-01T11:00:00Z", "activeUsers": 1820, "newUsers": 54, "pageViews": 11500, "userType": "Free"},
      {"timestamp": "2024-01-01T12:00:00Z", "activeUsers": 2100, "newUsers": 71, "pageViews": 13200, "userType": "Premium"},
      {"timestamp": "2024-01-01T13:00:00Z", "activeUsers": 1950, "newUsers": 43, "pageViews": 12800, "userType": "Free"},
      {"timestamp": "2024-01-01T14:00:00Z", "activeUsers": 2250, "newUsers": 58, "pageViews": 14500, "userType": "Premium"},
      {"timestamp": "2024-01-01T15:00:00Z", "activeUsers": 2400, "newUsers": 67, "pageViews": 15800, "userType": "Free"}
    ];
    
    this.state.data.financial_metrics = [
      {"quarter": "Q1 2024", "revenue": 250000, "profit": 45000, "expenses": 205000, "growth": 8.5},
      {"quarter": "Q2 2024", "revenue": 280000, "profit": 52000, "expenses": 228000, "growth": 12.0},
      {"quarter": "Q3 2024", "revenue": 310000, "profit": 58000, "expenses": 252000, "growth": 10.7},
      {"quarter": "Q4 2024", "revenue": 340000, "profit": 68000, "expenses": 272000, "growth": 9.7}
    ];
    
    this.state.data.product_performance = [
      {"product": "Product A", "units": 1250, "revenue": 125000, "rating": 4.5, "category": "Electronics"},
      {"product": "Product B", "units": 980, "revenue": 98000, "rating": 4.2, "category": "Software"},
      {"product": "Product C", "units": 1450, "revenue": 87000, "rating": 4.7, "category": "Services"},
      {"product": "Product D", "units": 750, "revenue": 112500, "rating": 4.0, "category": "Electronics"},
      {"product": "Product E", "units": 1120, "revenue": 89600, "rating": 4.3, "category": "Software"}
    ];
    
    this.applyFilters();
  }
  
  startRealTimeUpdates() {
    setInterval(() => {
      if (this.state.realTimeEnabled) {
        this.updateRealTimeData();
      }
    }, 5000); // Update every 5 seconds
  }
  
  updateRealTimeData() {
    // Simulate real-time data updates
    const salesData = [...this.state.data.sample_sales_data];
    const userAnalytics = [...this.state.data.user_analytics];
    
    // Add some randomness to simulate real-time changes
    salesData.forEach(item => {
      item.sales += Math.floor(Math.random() * 1000) - 500; // Random change
      if (item.sales < 0) item.sales = Math.abs(item.sales);
    });
    
    userAnalytics.forEach(item => {
      item.activeUsers += Math.floor(Math.random() * 100) - 50;
      if (item.activeUsers < 0) item.activeUsers = Math.abs(item.activeUsers);
    });
    
    this.setState({
      data: {
        ...this.state.data,
        sample_sales_data: salesData,
        user_analytics: userAnalytics
      },
      lastUpdate: new Date()
    });
    
    this.applyFilters();
    this.updateCharts();
    this.updateLastUpdateTime();
  }
  
  applyFilters() {
    const filtered = {};
    
    Object.keys(this.state.data).forEach(key => {
      filtered[key] = this.state.data[key].filter(item => {
        // Date filter
        if (this.state.filters.startDate && item.date) {
          if (new Date(item.date) < new Date(this.state.filters.startDate)) return false;
        }
        if (this.state.filters.endDate && item.date) {
          if (new Date(item.date) > new Date(this.state.filters.endDate)) return false;
        }
        
        // Category filter
        if (this.state.filters.categories.length > 0) {
          if (item.category && !this.state.filters.categories.includes(item.category)) return false;
          if (item.userType && !this.state.filters.categories.includes(item.userType)) return false;
        }
        
        // Search filter
        if (this.state.filters.searchTerm) {
          const searchLower = this.state.filters.searchTerm.toLowerCase();
          const searchFields = Object.values(item).join(' ').toLowerCase();
          if (!searchFields.includes(searchLower)) return false;
        }
        
        // Value range filter
        const numericFields = ['sales', 'revenue', 'activeUsers', 'profit'];
        const itemValue = numericFields.find(field => item[field]);
        if (itemValue) {
          const value = item[itemValue];
          if (this.state.filters.minValue && value < parseInt(this.state.filters.minValue)) return false;
          if (this.state.filters.maxValue && value > parseInt(this.state.filters.maxValue)) return false;
        }
        
        return true;
      });
    });
    
    this.state.filteredData = filtered;
  }
  
  updateCharts() {
    if (this.state.charts.lineChart) {
      this.updateLineChart();
    }
    if (this.state.charts.barChart) {
      this.updateBarChart();
    }
    if (this.state.charts.pieChart) {
      this.updatePieChart();
    }
    if (this.state.charts.areaChart) {
      this.updateAreaChart();
    }
  }
  
  updateLineChart() {
    const data = this.state.filteredData.uploaded_data || this.state.filteredData.sample_sales_data || [];
    this.state.charts.lineChart.data.labels = data.map(item => new Date(item.date).toLocaleDateString());
    this.state.charts.lineChart.data.datasets[0].data = data.map(item => item.sales);
    this.state.charts.lineChart.update('none');
  }
  
  updateBarChart() {
    const data = this.state.filteredData.financial_metrics || [];
    this.state.charts.barChart.data.labels = data.map(item => item.quarter);
    this.state.charts.barChart.data.datasets[0].data = data.map(item => item.revenue);
    this.state.charts.barChart.update('none');
  }
  
  updatePieChart() {
    const data = this.state.filteredData.product_performance || [];
    this.state.charts.pieChart.data.labels = data.map(item => item.product);
    this.state.charts.pieChart.data.datasets[0].data = data.map(item => item.units);
    this.state.charts.pieChart.update('none');
  }
  
  updateAreaChart() {
    const data = this.state.filteredData.user_analytics || [];
    this.state.charts.areaChart.data.labels = data.map(item => new Date(item.timestamp).toLocaleTimeString());
    this.state.charts.areaChart.data.datasets[0].data = data.map(item => item.activeUsers);
    this.state.charts.areaChart.update('none');
  }
  
  updateLastUpdateTime() {
    const lastUpdateEl = document.getElementById('last-update');
    if (lastUpdateEl) {
      lastUpdateEl.textContent = this.state.lastUpdate.toLocaleTimeString();
    }
  }
}

// Initialize global store
const store = new DashboardStore();

// Chart colors based on design system
const chartColors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325', '#944454', '#13343B'];

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

function initializeApp() {
  setupEventListeners();
  initializeCharts();
  setupFilters();
  updateAnalytics();
  updateDataTable();
  store.updateLastUpdateTime();
  
  // Subscribe to store changes
  store.subscribe((state) => {
    updateAnalytics();
    updateDataTable();
  });
}

function setupEventListeners() {
  // Theme toggle
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }
  
  // Navigation
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const view = e.target.getAttribute('data-view');
      if (view) {
        switchView(view);
      }
    });
  });
  
  // Clear filters
  const clearFiltersBtn = document.getElementById('clear-filters');
  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener('click', clearFilters);
  }
  
  // File upload
  setupFileUpload();
  
  // Export functionality
  setupExportListeners();
  
  // Filter inputs
  setupFilterInputs();
  
  // Sample data buttons
  setupSampleDataButtons();
  
  // Modal close
  const closeModal = document.getElementById('close-modal');
  if (closeModal) {
    closeModal.addEventListener('click', () => {
      document.getElementById('export-modal').classList.add('hidden');
    });
  }
}

function toggleTheme() {
  const currentTheme = store.state.theme;
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  
  document.documentElement.setAttribute('data-color-scheme', newTheme);
  store.setState({ theme: newTheme });
  
  const themeIcon = document.getElementById('theme-icon');
  if (themeIcon) {
    themeIcon.textContent = newTheme === 'light' ? '🌙' : '☀️';
  }
  
  showToast(`Switched to ${newTheme} theme`);
}

function switchView(viewName) {
  // Update navigation
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
  });
  const activeLink = document.querySelector(`[data-view="${viewName}"]`);
  if (activeLink) {
    activeLink.classList.add('active');
  }
  
  // Update content
  document.querySelectorAll('.view').forEach(view => {
    view.classList.remove('active');
  });
  const activeView = document.getElementById(`${viewName}-view`);
  if (activeView) {
    activeView.classList.add('active');
  }
  
  store.setState({ currentView: viewName });
  
  // Update charts when switching to overview
  if (viewName === 'overview') {
    setTimeout(() => {
      store.updateCharts();
    }, 100);
  }
}

function initializeCharts() {
  // Line Chart
  const lineCtx = document.getElementById('line-chart');
  if (lineCtx) {
    const lineChart = new Chart(lineCtx.getContext('2d'), {
      type: 'line',
      data: {
        labels: store.state.filteredData.sample_sales_data ? 
          store.state.filteredData.sample_sales_data.map(item => new Date(item.date).toLocaleDateString()) : [],
        datasets: [{
          label: 'Sales ($)',
          data: store.state.filteredData.sample_sales_data ? 
            store.state.filteredData.sample_sales_data.map(item => item.sales) : [],
          borderColor: chartColors[0],
          backgroundColor: chartColors[0] + '20',
          tension: 0.4,
          fill: true
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: function(value) {
                return '$' + value.toLocaleString();
              }
            }
          }
        }
      }
    });
    store.state.charts.lineChart = lineChart;
  }
  
  // Bar Chart
  const barCtx = document.getElementById('bar-chart');
  if (barCtx) {
    const barChart = new Chart(barCtx.getContext('2d'), {
      type: 'bar',
      data: {
        labels: store.state.filteredData.financial_metrics ? 
          store.state.filteredData.financial_metrics.map(item => item.quarter) : [],
        datasets: [{
          label: 'Revenue ($)',
          data: store.state.filteredData.financial_metrics ? 
            store.state.filteredData.financial_metrics.map(item => item.revenue) : [],
          backgroundColor: chartColors[1],
          borderColor: chartColors[1],
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: function(value) {
                return '$' + value.toLocaleString();
              }
            }
          }
        }
      }
    });
    store.state.charts.barChart = barChart;
  }
  
  // Pie Chart
  const pieCtx = document.getElementById('pie-chart');
  if (pieCtx) {
    const pieChart = new Chart(pieCtx.getContext('2d'), {
      type: 'pie',
      data: {
        labels: store.state.filteredData.product_performance ? 
          store.state.filteredData.product_performance.map(item => item.product) : [],
        datasets: [{
          label: 'Units Sold',
          data: store.state.filteredData.product_performance ? 
            store.state.filteredData.product_performance.map(item => item.units) : [],
          backgroundColor: chartColors,
          borderWidth: 2,
          borderColor: '#ffffff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom'
          }
        }
      }
    });
    store.state.charts.pieChart = pieChart;
  }
  
  // Area Chart
  const areaCtx = document.getElementById('area-chart');
  if (areaCtx) {
    const areaChart = new Chart(areaCtx.getContext('2d'), {
      type: 'line',
      data: {
        labels: store.state.filteredData.user_analytics ? 
          store.state.filteredData.user_analytics.map(item => new Date(item.timestamp).toLocaleTimeString()) : [],
        datasets: [{
          label: 'Active Users',
          data: store.state.filteredData.user_analytics ? 
            store.state.filteredData.user_analytics.map(item => item.activeUsers) : [],
          borderColor: chartColors[2],
          backgroundColor: chartColors[2] + '40',
          fill: true,
          tension: 0.4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true
          }
        },
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });
    store.state.charts.areaChart = areaChart;
  }
  
  // Initial chart updates
  setTimeout(() => {
    store.updateCharts();
  }, 100);
}

function setupFilters() {
  // Get unique categories from all data
  const allCategories = new Set();
  Object.values(store.state.data).forEach(dataset => {
    dataset.forEach(item => {
      if (item.category) allCategories.add(item.category);
      if (item.userType) allCategories.add(item.userType);
    });
  });
  
  const categoryFilters = document.getElementById('category-filters');
  if (categoryFilters) {
    categoryFilters.innerHTML = '';
    
    allCategories.forEach(category => {
      const checkbox = document.createElement('div');
      checkbox.className = 'filter-checkbox';
      checkbox.innerHTML = `
        <input type="checkbox" id="cat-${category}" value="${category}">
        <label for="cat-${category}">${category}</label>
      `;
      categoryFilters.appendChild(checkbox);
    });
  }
}

function setupFilterInputs() {
  // Date filters
  const startDate = document.getElementById('start-date');
  const endDate = document.getElementById('end-date');
  
  if (startDate) startDate.addEventListener('change', updateFilters);
  if (endDate) endDate.addEventListener('change', updateFilters);
  
  // Search filter with debounce
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        updateFilters();
      }, 300);
    });
  }
  
  // Value range filters
  const minValue = document.getElementById('min-value');
  const maxValue = document.getElementById('max-value');
  
  if (minValue) minValue.addEventListener('input', debounce(updateFilters, 300));
  if (maxValue) maxValue.addEventListener('input', debounce(updateFilters, 300));
  
  // Category checkboxes
  document.addEventListener('change', (e) => {
    if (e.target.matches('#category-filters input[type="checkbox"]')) {
      updateFilters();
    }
  });
}

function updateFilters() {
  const filters = {
    startDate: document.getElementById('start-date')?.value || '',
    endDate: document.getElementById('end-date')?.value || '',
    searchTerm: document.getElementById('search-input')?.value || '',
    minValue: document.getElementById('min-value')?.value || '',
    maxValue: document.getElementById('max-value')?.value || '',
    categories: Array.from(document.querySelectorAll('#category-filters input[type="checkbox"]:checked') || [])
      .map(cb => cb.value)
  };
  
  store.setState({ filters });
  store.applyFilters();
  store.updateCharts();
  
  showToast('Filters applied');
}

function clearFilters() {
  // Clear form inputs
  const startDate = document.getElementById('start-date');
  const endDate = document.getElementById('end-date');
  const searchInput = document.getElementById('search-input');
  const minValue = document.getElementById('min-value');
  const maxValue = document.getElementById('max-value');
  
  if (startDate) startDate.value = '';
  if (endDate) endDate.value = '';
  if (searchInput) searchInput.value = '';
  if (minValue) minValue.value = '';
  if (maxValue) maxValue.value = '';
  
  // Clear checkboxes
  document.querySelectorAll('#category-filters input[type="checkbox"]').forEach(cb => {
    cb.checked = false;
  });
  
  // Update store
  store.setState({
    filters: {
      startDate: '', endDate: '', categories: [], searchTerm: '', minValue: '', maxValue: ''
    }
  });
  
  store.applyFilters();
  store.updateCharts();
  
  showToast('Filters cleared successfully');
}

function updateAnalytics() {
  const salesData = store.state.filteredData.uploaded_data || store.state.filteredData.sample_sales_data || [];
  const userAnalytics = store.state.filteredData.user_analytics || [];
  const financialData = store.state.filteredData.financial_metrics || [];
  
  // Calculate metrics
  const totalSales = salesData.reduce((sum, item) => sum + item.sales, 0);
  const totalRevenue = financialData.reduce((sum, item) => sum + item.revenue, 0);
  const maxActiveUsers = Math.max(...userAnalytics.map(item => item.activeUsers), 0);
  
  // Update DOM
  const totalSalesEl = document.getElementById('total-sales');
  const totalRevenueEl = document.getElementById('total-revenue');
  const activeUsersEl = document.getElementById('active-users');
  
  if (totalSalesEl) totalSalesEl.textContent = '$' + totalSales.toLocaleString();
  if (totalRevenueEl) totalRevenueEl.textContent = '$' + totalRevenue.toLocaleString();
  if (activeUsersEl) activeUsersEl.textContent = maxActiveUsers.toLocaleString();
  
  // Update changes (simulated)
  const salesChangeEl = document.getElementById('sales-change');
  const revenueChangeEl = document.getElementById('revenue-change');
  const usersChangeEl = document.getElementById('users-change');
  
  if (salesChangeEl) salesChangeEl.textContent = '+12.5%';
  if (revenueChangeEl) revenueChangeEl.textContent = '+8.3%';
  if (usersChangeEl) usersChangeEl.textContent = '+15.2%';
}

function updateDataTable() {
  const tableContainer = document.getElementById('data-table');
  if (!tableContainer) return;

  const salesData = store.state.filteredData.uploaded_data || store.state.filteredData.sample_sales_data || [];
  
  if (salesData.length === 0) {
    tableContainer.innerHTML = '<div class="loading">No data available</div>';
    return;
  }
  
  const headers = Object.keys(salesData[0]);
  const tableHTML = `
    <table>
      <thead>
        <tr>
          ${headers.map(header => `<th>${header.charAt(0).toUpperCase() + header.slice(1)}</th>`).join('')}
        </tr>
      </thead>
      <tbody>
        ${salesData.slice(0, 50).map(row => 
          `<tr>
            ${headers.map(header => 
              `<td>${typeof row[header] === 'number' && header.includes('sales') ? 
                '$' + row[header].toLocaleString() : row[header]}</td>`
            ).join('')}
          </tr>`
        ).join('')}
      </tbody>
    </table>
  `;
  
  tableContainer.innerHTML = tableHTML;
}

function setupFileUpload() {
  const dropzone = document.getElementById('dropzone');
  const fileInput = document.getElementById('file-input');
  const fileSelect = document.getElementById('file-select');
  
  if (fileSelect && fileInput) {
    fileSelect.addEventListener('click', () => fileInput.click());
  }
  
  if (dropzone) {
    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('dragover');
    });
    
    dropzone.addEventListener('dragleave', () => {
      dropzone.classList.remove('dragover');
    });
    
    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('dragover');
      handleFiles(e.dataTransfer.files);
    });
  }
  
  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      handleFiles(e.target.files);
    });
  }
}

function handleFiles(files) {
  Array.from(files).forEach(file => {
    if (file.type === 'text/csv' || file.type === 'application/json' || file.name.endsWith('.csv') || file.name.endsWith('.json')) {
      uploadFile(file);
    } else {
      showToast('Please upload CSV or JSON files only', 'error');
    }
  });
}

function uploadFile(file) {
  const progressContainer = document.getElementById('upload-progress');
  const progressFill = document.getElementById('progress-fill');
  const progressText = document.getElementById('progress-text');
  
  if (progressContainer) {
    progressContainer.classList.remove('hidden');
  }
  
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      let data;
      if (file.name.endsWith('.json')) {
        data = JSON.parse(e.target.result);
      } else {
        data = parseCSV(e.target.result);
      }
      
      // Add uploaded data to store
      const dataKey = 'uploaded_data';
      store.setState({
        data: {
          ...store.state.data,
          [dataKey]: data
        }
      });

      store.applyFilters();
      setupFilters();
      store.updateCharts();
      switchView('overview');
      
      if (progressFill) progressFill.style.width = '100%';
      if (progressText) progressText.textContent = 'Upload complete!';
      
      setTimeout(() => {
        if (progressContainer) progressContainer.classList.add('hidden');
        if (progressFill) progressFill.style.width = '0%';
        if (progressText) progressText.textContent = 'Uploading...';
      }, 2000);
      
      showToast(`File ${file.name} uploaded successfully`);
      
    } catch (error) {
      showToast('Error parsing file: ' + error.message, 'error');
      if (progressContainer) progressContainer.classList.add('hidden');
    }
  };
  
  // Simulate progress
  let progress = 0;
  const progressInterval = setInterval(() => {
    progress += 10;
    if (progressFill) progressFill.style.width = progress + '%';
    if (progress >= 90) {
      clearInterval(progressInterval);
    }
  }, 100);
  
  reader.readAsText(file);
}

function parseCSV(csvText) {
  const lines = csvText.trim().split('\n');
  const headers = lines[0].split(',').map(h => h.trim());
  const data = [];
  
  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',').map(v => v.trim());
    const row = {};
    headers.forEach((header, index) => {
      let value = values[index] || '';
      // Try to parse as number
      if (!isNaN(value) && value !== '') {
        value = parseFloat(value);
      }
      row[header] = value;
    });
    data.push(row);
  }
  
  return data;
}

function setupSampleDataButtons() {
  const sampleButtons = document.querySelectorAll('[data-sample]');
  sampleButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      const sampleType = e.target.getAttribute('data-sample');
      loadSampleData(sampleType);
    });
  });
}

function loadSampleData(type) {
  let dataKey = '';
  let message = '';
  
  switch(type) {
    case 'sales':
      dataKey = 'sample_sales_data';
      message = 'Sales data loaded';
      break;
    case 'analytics':
      dataKey = 'user_analytics';
      message = 'User analytics data loaded';
      break;
    case 'financial':
      dataKey = 'financial_metrics';
      message = 'Financial data loaded';
      break;
    case 'products':
      dataKey = 'product_performance';
      message = 'Product performance data loaded';
      break;
  }
  
  if (dataKey && store.state.data[dataKey]) {
    showToast(message);
    switchView('overview');
    setTimeout(() => {
      store.updateCharts();
    }, 100);
  }
}

function setupExportListeners() {
  // Chart export buttons
  document.querySelectorAll('.export-chart').forEach(button => {
    button.addEventListener('click', (e) => {
      const chartId = e.target.getAttribute('data-chart');
      exportChart(chartId);
    });
  });
  
  // Data export buttons
  const exportCsvBtn = document.getElementById('export-csv');
  const exportJsonBtn = document.getElementById('export-json');
  const exportAllChartsBtn = document.getElementById('export-all-charts');
  const exportPdfBtn = document.getElementById('export-pdf');
  
  if (exportCsvBtn) exportCsvBtn.addEventListener('click', () => exportData('csv'));
  if (exportJsonBtn) exportJsonBtn.addEventListener('click', () => exportData('json'));
  if (exportAllChartsBtn) exportAllChartsBtn.addEventListener('click', exportAllCharts);
  if (exportPdfBtn) exportPdfBtn.addEventListener('click', exportPDF);
}

function exportChart(chartId) {
  const canvas = document.getElementById(chartId);
  if (canvas) {
    const link = document.createElement('a');
    link.download = `${chartId}-${Date.now()}.png`;
    link.href = canvas.toDataURL();
    link.click();
    showToast('Chart exported successfully');
  }
}

function exportData(format) {
  const allData = store.state.filteredData;
  let content, filename;
  
  if (format === 'csv') {
    content = convertToCSV(allData);
    filename = `dashboard-data-${Date.now()}.csv`;
  } else {
    content = JSON.stringify(allData, null, 2);
    filename = `dashboard-data-${Date.now()}.json`;
  }
  
  const blob = new Blob([content], { type: format === 'csv' ? 'text/csv' : 'application/json' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  
  showExportModal(`Data exported as ${format.toUpperCase()} successfully!`);
}

function convertToCSV(data) {
  let csv = '';
  
  Object.keys(data).forEach(datasetName => {
    csv += `\n--- ${datasetName} ---\n`;
    const dataset = data[datasetName];
    
    if (dataset.length > 0) {
      const headers = Object.keys(dataset[0]);
      csv += headers.join(',') + '\n';
      
      dataset.forEach(row => {
        csv += headers.map(header => row[header] || '').join(',') + '\n';
      });
    }
  });
  
  return csv;
}

function exportAllCharts() {
  const chartIds = ['line-chart', 'bar-chart', 'pie-chart', 'area-chart'];
  chartIds.forEach((chartId, index) => {
    setTimeout(() => exportChart(chartId), index * 200); // Delay between exports
  });
  showToast('All charts exported successfully');
}

function exportPDF() {
  showToast('PDF export feature: Use browser print to save as PDF', 'info');
  window.print();
}

function showExportModal(message) {
  const exportModal = document.getElementById('export-modal');
  const exportMessage = document.getElementById('export-message');
  
  if (exportMessage) exportMessage.textContent = message;
  if (exportModal) exportModal.classList.remove('hidden');
}

function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  
  if (toast && toastMessage) {
    toastMessage.textContent = message;
    toast.className = `toast ${type}`;
    toast.classList.remove('hidden');
    
    setTimeout(() => {
      toast.classList.add('hidden');
    }, 3000);
  }
}

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Utility functions
function formatNumber(num) {
  return new Intl.NumberFormat().format(num);
}

function formatCurrency(num) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(num);
}