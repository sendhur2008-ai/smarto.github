Chart.defaults.color = '#94a3b8';
Chart.defaults.font.family = "'Outfit', sans-serif";
Chart.defaults.font.size = 14;
const gridColor = 'rgba(255, 255, 255, 0.05)';
const tooltipBgColor = 'rgba(6, 9, 14, 0.9)';

let envChart, gasChart, alertChart, sdChart;

document.addEventListener('DOMContentLoaded', () => {

    /* --- Theme Toggling --- */
    const themeToggle = document.getElementById('theme-toggle');
    const htmlEl = document.documentElement;
    themeToggle.addEventListener('change', (e) => {
        if (e.target.checked) {
            htmlEl.setAttribute('data-theme', 'light');
            Chart.defaults.color = '#475569';
            updateChartsGrid('rgba(0, 0, 0, 0.05)');
        } else {
            htmlEl.setAttribute('data-theme', 'dark');
            Chart.defaults.color = '#94a3b8';
            updateChartsGrid('rgba(255, 255, 255, 0.05)');
        }
    });

    function updateChartsGrid(newGridColor) {
        [envChart, gasChart, alertChart].forEach(chart => {
            if (chart && chart.options.scales) {
                if (chart.options.scales.x) chart.options.scales.x.grid.color = newGridColor;
                if (chart.options.scales.y) chart.options.scales.y.grid.color = newGridColor;
                chart.update();
            }
        });
    }

    /* --- SPA Navigation (Horizontal) --- */
    const navItems = document.querySelectorAll('.nav-item');
    const viewSections = document.querySelectorAll('.view-section');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            viewSections.forEach(section => {
                section.classList.add('hidden');
                section.classList.remove('active');
            });
            const targetEl = document.getElementById('view-' + item.getAttribute('data-target'));
            if (targetEl) {
                targetEl.classList.remove('hidden');
                targetEl.classList.add('active');
            }
        });
    });

    /* --- Multilingual Dictionary --- */
    const dictionary = {
        en: {
            nav_dashboard: "Dashboard", nav_analytics: "Analytics", nav_alerts: "Alerts", nav_controls: "Control Centre", nav_storage: "Storage", nav_ai: "AI Insights", nav_settings: "Settings",
            warehouse_title: "Warehouse 1 – Main Storage", live_overview: "Live system monitoring and energy distribution",
            temp: "Temperature", hum: "Humidity", gas: "Spoilage Gas", vent: "Ventilation",
            opt_temp: "Optimal: 20–30°C", opt_hum: "Optimal: 60–70%", opt_gas: "Safe: < 300 PPM", sys_active: "System Active",
            power_monitor: "Power Monitoring System", battery_status: "Battery Status", solar_status: "Solar System Status",
            env_trends: "Environment Trends", gas_conc: "Gas Concentration"
        },
        hi: {
            nav_dashboard: "डैशबोर्ड", nav_analytics: "एनालिटिक्स", nav_alerts: "अलर्ट", nav_controls: "कंट्रोल सेंटर", nav_storage: "स्टोरेज", nav_ai: "AI सुझाव", nav_settings: "सेटिंग्स",
            warehouse_title: "गोदाम 1 - मुख्य भंडारण", live_overview: "लाइव सिस्टम निगरानी और ऊर्जा वितरण",
            temp: "तापमान", hum: "नमी", gas: "खराब गैस", vent: "वेंटिलेशन",
            opt_temp: "अनुकूल: 20–30°C", opt_hum: "अनुकूल: 60–70%", opt_gas: "सुरक्षित: < 300 PPM", sys_active: "सिस्टम सक्रिय है",
            power_monitor: "पावर मॉनिटरिंग सिस्टम", battery_status: "बैटरी की स्थिति", solar_status: "सौर प्रणाली की स्थिति",
            env_trends: "पर्यावरण के रुझान", gas_conc: "गैस सांद्रता"
        },
        ta: {
            nav_dashboard: "முகப்பு", nav_analytics: "பகுப்பாய்வு", nav_alerts: "எச்சரிக்கைகள்", nav_controls: "கட்டுப்பாட்டு மையம்", nav_storage: "சேமிப்பகம்", nav_ai: "AI விபரங்கள்", nav_settings: "அமைப்புகள்",
            warehouse_title: "கிடங்கு 1 - பிரதான சேமிப்பு", live_overview: "நேரடி அமைப்பு கண்காணிப்பு",
            temp: "வெப்பநிலை", hum: "ஈரப்பதம்", gas: "கெட்டுப்போகும் வாயு", vent: "காற்றோட்டம்",
            opt_temp: "உகந்த: 20–30°C", opt_hum: "உகந்த: 60–70%", opt_gas: "பாதுகாப்பான: < 300 PPM", sys_active: "கணினி செயலில் உள்ளது",
            power_monitor: "சக்தி கண்காணிப்பு அமைப்பு", battery_status: "பேட்டரி நிலை", solar_status: "சூரிய அமைப்பு நிலை",
            env_trends: "சுற்றுச்சூழல் போக்குகள்", gas_conc: "வாயு செறிவு"
        }
    };

    const langSwitch = document.getElementById('langSwitch');
    langSwitch.addEventListener('change', (e) => {
        const langCode = e.target.value;
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dictionary[langCode] && dictionary[langCode][key]) {
                // If element has inner tags (like icons), we only want to replace the text node.
                // Best approach: If we stored i18n on span specifically, just innerText
                el.innerHTML = el.innerHTML.includes('<i ') 
                    ? el.innerHTML.replace(/(<\/i>\s*).*$/, `$1${dictionary[langCode][key]}`)
                    : dictionary[langCode][key];
                
                // fallback for simple spans
                if (!el.innerHTML.includes('<i ')) {
                    el.innerText = dictionary[langCode][key];
                }
            }
        });
    });

    /* --- Control Centre Logic --- */
    
    // Fan Logic
    const toggleFan = document.getElementById('toggle-fan');
    const ctrlFanIcon = document.getElementById('ctrl-fan-icon');
    const dashFanIcon = document.getElementById('dash-fan-icon');
    const dashFanStatus = document.getElementById('dash-fan-status');

    toggleFan.addEventListener('change', (e) => {
        if (e.target.checked) {
            ctrlFanIcon.classList.add('fa-spin', 'active-glow-green');
            dashFanIcon.classList.add('fa-spin');
            dashFanStatus.classList.add('status-on');
            dashFanStatus.innerText = 'ON';
            dashFanStatus.style.color = '';
            dashFanStatus.style.textShadow = '';
        } else {
            ctrlFanIcon.classList.remove('fa-spin', 'active-glow-green');
            dashFanIcon.classList.remove('fa-spin');
            dashFanStatus.classList.remove('status-on');
            dashFanStatus.innerText = 'OFF';
            dashFanStatus.style.color = 'var(--text-secondary)';
            dashFanStatus.style.textShadow = 'none';
        }
    });

    // Bulb Logic
    const toggleBulb = document.getElementById('toggle-bulb');
    const ctrlBulbIcon = document.getElementById('ctrl-bulb-icon');
    const bulbRays = document.getElementById('bulb-rays');
    const bulbStatusText = document.getElementById('bulb-status-text');

    toggleBulb.addEventListener('change', (e) => {
        if (e.target.checked) {
            ctrlBulbIcon.classList.remove('icon-off');
            ctrlBulbIcon.classList.add('icon-yellow');
            bulbRays.classList.remove('hidden');
            bulbRays.classList.add('active');
            bulbStatusText.innerHTML = '<strong class="text-yellow">Heating element ACTIVE</strong>';
        } else {
            ctrlBulbIcon.classList.add('icon-off');
            ctrlBulbIcon.classList.remove('icon-yellow');
            bulbRays.classList.add('hidden');
            bulbRays.classList.remove('active');
            bulbStatusText.innerText = 'Heating element inactive';
        }
    });

    // Power Source Switch logic
    const btnSolar = document.getElementById('btn-solar');
    const btnBattery = document.getElementById('btn-battery');
    const activePwrText = document.getElementById('active-pwr-text');
    const activePwrIcon = document.getElementById('active-pwr-icon');
    const mainPowerStatusBadge = document.getElementById('main-power-status');

    btnSolar.addEventListener('click', () => {
        btnSolar.classList.add('active');
        btnBattery.classList.remove('active');
        
        activePwrIcon.className = 'fa-solid fa-solar-panel text-neon bounce-anim';
        activePwrText.className = 'text-neon';
        activePwrText.innerText = 'Solar Power Active';

        mainPowerStatusBadge.innerHTML = '<i class="fa-solid fa-sun fa-spin-slow"></i> <span style="font-weight: 800;">Solar Panel is Charging</span>';
        mainPowerStatusBadge.classList.remove('text-orange');
        mainPowerStatusBadge.classList.add('text-neon');
    });

    btnBattery.addEventListener('click', () => {
        btnBattery.classList.add('active');
        btnSolar.classList.remove('active');
        
        activePwrIcon.className = 'fa-solid fa-battery-half text-orange bounce-anim';
        activePwrText.className = 'text-orange';
        activePwrText.innerText = 'Battery Power Active';

        mainPowerStatusBadge.innerHTML = '<i class="fa-solid fa-battery-quarter"></i> <span>Running on Battery</span>';
        mainPowerStatusBadge.classList.remove('text-neon');
        mainPowerStatusBadge.classList.add('text-orange');
    });


    /* --- Charts Initialization --- */
    const ctxEnv = document.getElementById('envTrendsChart');
    if (ctxEnv) {
        const tGrad = ctxEnv.getContext('2d').createLinearGradient(0,0,0,400);
        tGrad.addColorStop(0, 'rgba(251, 146, 60, 0.2)'); tGrad.addColorStop(1, 'rgba(251, 146, 60, 0)');
        const hGrad = ctxEnv.getContext('2d').createLinearGradient(0,0,0,400);
        hGrad.addColorStop(0, 'rgba(56, 189, 248, 0.2)'); hGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');

        envChart = new Chart(ctxEnv, {
            type: 'line',
            data: {
                labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'],
                datasets: [
                    { label: 'Temp (°C)', data: [21.5, 23.0, 24.2, 25.0, 24.5, 23.5, 22.0], borderColor: '#fb923c', backgroundColor: tGrad, fill: true, tension: 0.4 },
                    { label: 'Humidity (%)', data: [62, 64, 66, 68, 65, 63, 61], borderColor: '#38bdf8', backgroundColor: hGrad, fill: true, tension: 0.4 }
                ]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { position: 'top', labels: { usePointStyle: true } } },
                scales: { x: { grid: { display: false } }, y: { grid: { color: gridColor } } }
            }
        });
    }

    const ctxGas = document.getElementById('gasChart');
    if (ctxGas) {
        const gGrad = ctxGas.getContext('2d').createLinearGradient(0,0,0,300);
        gGrad.addColorStop(0, '#00ff88'); gGrad.addColorStop(1, 'rgba(0, 255, 136, 0.05)');

        gasChart = new Chart(ctxGas, {
            type: 'bar',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{ label: 'Spoilage Gas (PPM)', data: [65, 80, 110, 140, 90, 85, 90], backgroundColor: gGrad, borderRadius: 8 }]
            },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false } }, y: { beginAtZero: true, grid: { color: gridColor } } } }
        });
    }

    const ctxAlert = document.getElementById('alertHistoryChart');
    if (ctxAlert) {
        alertChart = new Chart(ctxAlert, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{ label: 'Alerts Triggered', data: [2, 5, 1, 3, 6, 4, 3], borderColor: '#f87171', backgroundColor: 'rgba(248, 113, 113, 0.1)', fill: true, tension: 0.4, pointBackgroundColor: '#f87171', borderWidth: 3 }]
            },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false } }, y: { beginAtZero: true, grid: { color: gridColor }, ticks: { stepSize: 2 } } } }
        });
    }

    const ctxSd = document.getElementById('sdCardChart');
    if (ctxSd) {
        sdChart = new Chart(ctxSd, {
            type: 'doughnut',
            data: {
                labels: ['Used Storage', 'Free Space'],
                datasets: [{ data: [45, 55], backgroundColor: ['#00ff88', 'rgba(255, 255, 255, 0.05)'], borderWidth: 0, hoverOffset: 4 }]
            },
            options: { responsive: true, maintainAspectRatio: false, cutout: '80%', plugins: { legend: { display: false } } }
        });
    }

    /* --- IOT WEBSOCKET CONNECTION --- */
    const espIpInput = document.getElementById('esp-ip');
    const btnSaveIp = document.getElementById('btn-save-ip');
    const btnRetryConn = document.getElementById('btn-retry-conn');
    const connStatusBadge = document.getElementById('connection-status');
    const connIcon = document.getElementById('conn-icon');
    const connText = document.getElementById('conn-text');
    const sysDeviceStatus = document.getElementById('sys-device-status');
    const settingsLogContainer = document.getElementById('settings-log-container');
    const tempThresholdInput = document.getElementById('temp-threshold');
    
    // Dashboard Elements
    const dashTemp = document.getElementById('dash-temp');
    const dashHum = document.getElementById('dash-hum');
    const dashTempIcon = document.getElementById('dash-temp-icon');
    const dashTempStatus = document.getElementById('dash-temp-status');

    let ws = null;
    let savedIP = localStorage.getItem('esp32_ip') || '10.54.94.210';
    if(espIpInput) { espIpInput.value = savedIP; }


    function getTimestamp() {
        const now = new Date();
        return now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', second:'2-digit'});
    }

    function addLog(message, type = 'normal') {
        if(!settingsLogContainer) return;
        const div = document.createElement('div');
        div.className = 'tl-item ' + (type === 'warning' ? 'warning' : '');
        div.innerHTML = `
            <div class="tl-time">${getTimestamp()}</div>
            <div class="tl-content ${type==='success'?'text-neon':(type==='warning'?'text-orange':'')}">${message}</div>
        `;
        settingsLogContainer.prepend(div);
        if (settingsLogContainer.children.length > 50) {
            settingsLogContainer.lastChild.remove();
        }
    }

    function updateConnStatus(status) {
        if(status === 'connected') {
            if(connStatusBadge) {
                connStatusBadge.style.background = 'rgba(16, 185, 129, 0.1)';
                connStatusBadge.style.borderColor = 'var(--neon-green-dim)';
                connStatusBadge.style.color = 'var(--neon-green)';
            }
            if(connIcon) connIcon.className = 'fa-solid fa-wifi';
            if(connText) connText.innerText = 'Connected';
            if(sysDeviceStatus) {
                sysDeviceStatus.innerText = 'Online';
                sysDeviceStatus.className = 'text-neon';
            }
        } else if(status === 'disconnected' || status === 'error') {
            if(connStatusBadge) {
                connStatusBadge.style.background = 'rgba(248, 113, 113, 0.1)';
                connStatusBadge.style.borderColor = 'rgba(248, 113, 113, 0.4)';
                connStatusBadge.style.color = 'var(--accent-red)';
            }
            if(connIcon) connIcon.className = 'fa-solid fa-wifi-slash';
            if(connText) connText.innerText = status === 'error' ? 'Error' : 'Disconnected';
            if(sysDeviceStatus) {
                sysDeviceStatus.innerText = 'Offline';
                sysDeviceStatus.className = 'text-red';
            }
        } else if(status === 'connecting') {
            if(connStatusBadge) {
                connStatusBadge.style.background = 'rgba(250, 204, 21, 0.1)';
                connStatusBadge.style.borderColor = 'rgba(250, 204, 21, 0.4)';
                connStatusBadge.style.color = 'var(--accent-yellow)';
            }
            if(connIcon) connIcon.className = 'fa-solid fa-spinner fa-spin';
            if(connText) connText.innerText = 'Connecting...';
            if(sysDeviceStatus) {
                sysDeviceStatus.innerText = 'Connecting...';
                sysDeviceStatus.className = 'text-yellow';
            }
        }
    }

    function connectWebSocket() {
        if(!savedIP) {
            addLog('No IP address configured. Please set it in Settings.', 'warning');
            updateConnStatus('disconnected');
            return;
        }
        
        if(ws) {
            ws.close();
        }

        updateConnStatus('connecting');
        addLog(`Attempting connection to ws://${savedIP}:80...`);

        try {
            ws = new WebSocket(`ws://${savedIP}:80`);

            ws.onopen = () => {
                updateConnStatus('connected');
                addLog('Device connected successfully.', 'success');
            };

            ws.onmessage = (event) => {
                try {
                    const data = JSON.parse(event.data);
                    
                    if(data.temp !== undefined && dashTemp) {
                        const tempValue = parseFloat(data.temp);
                        dashTemp.innerText = tempValue.toFixed(1);
                        
                        const threshold = parseFloat(tempThresholdInput ? tempThresholdInput.value : 35) || 35;
                        if(tempValue > threshold) {
                            if(dashTempIcon) {
                                dashTempIcon.className = 'fa-solid fa-triangle-exclamation';
                                dashTempIcon.style.color = 'var(--accent-red)';
                            }
                            if(dashTempStatus) {
                                dashTempStatus.innerText = 'Temperature is High';
                                dashTempStatus.style.color = 'var(--accent-red)';
                            }
                            addLog(`Alert: Temperature is High (${tempValue.toFixed(1)}°C) > Threshold (${threshold}°C)`, 'warning');
                        } else {
                            if(dashTempIcon) {
                                dashTempIcon.className = 'fa-solid fa-circle-check';
                                dashTempIcon.style.color = '';
                            }
                            if(dashTempStatus) {
                                dashTempStatus.innerText = 'Normal';
                                dashTempStatus.style.color = '';
                            }
                        }
                    }
                    if(data.humidity !== undefined && dashHum) {
                        dashHum.innerText = parseFloat(data.humidity).toFixed(1);
                    }
                    
                    if(data.ack) {
                        addLog(`Received ACK: ${data.ack}`, 'success');
                    }
                } catch(e) {
                    console.error('JSON Parse Error', e);
                }
            };

            ws.onerror = (error) => {
                updateConnStatus('error');
                addLog('Connection error occurred.', 'warning');
            };

            ws.onclose = () => {
                updateConnStatus('disconnected');
                addLog('Device disconnected.', 'warning');
            };
            
        } catch(e) {
            updateConnStatus('error');
            addLog(`Invalid WebSocket URL or network error: ${e.message}`, 'warning');
        }
    }

    if(btnSaveIp) {
        btnSaveIp.addEventListener('click', () => {
            const ip = espIpInput.value.trim();
            if(ip) {
                savedIP = ip;
                localStorage.setItem('esp32_ip', ip);
                addLog(`Saved new IP: ${ip}`, 'normal');
                connectWebSocket();
            } else {
                addLog('Please enter a valid IP address.', 'warning');
            }
        });
    }

    if(btnRetryConn) {
        btnRetryConn.addEventListener('click', () => {
            connectWebSocket();
        });
    }

    if(toggleFan) {
        toggleFan.addEventListener('change', (e) => {
            const commandText = e.target.checked ? 'ON' : 'OFF';
            const msg = { control: commandText };
            
            if(ws && ws.readyState === WebSocket.OPEN) {
                ws.send(JSON.stringify(msg));
                addLog(`Sent command: Toggle Fan ${commandText}`);
            } else {
                addLog(`Cannot send command. WebSocket not connected. (Tried: Fan ${commandText})`, 'warning');
            }
        });
    }

    connectWebSocket();

});
