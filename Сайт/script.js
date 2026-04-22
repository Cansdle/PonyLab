async function updateData() {
    try {
        const response = await fetch('GET_state.json');
        if (!response.ok) return;
        const data = await response.json();
        
        // 1. ЛЕВАЯ ПАНЕЛЬ (СОСТОЯНИЕ)
        const sensorIds = ['ph', 'ec', 'temp_sol', 'water_level', 'temp_air', 'humidity', 'co2', 'light'];
        const values = [
            data.sensors.ph, data.sensors.ec, data.sensors.temp_sol + " °C",
            data.sensors.level, data.sensors.temp_air + " °C", data.sensors.humidity + " %",
            data.sensors.co2 + " ppm", data.sensors.light + " лк"
        ];

        sensorIds.forEach((id, index) => {
            const el = document.getElementById(id);
            if (el) el.innerText = values[index];
        });

        // 2. АНАЛИЗ РОСТА
        document.getElementById('growth_stage').innerText = data.plant.stage;
        document.getElementById('health_val').innerText = data.plant.health + "%";
        document.getElementById('health_fill').style.width = data.plant.health + "%";
        if (document.getElementById('disease')) {
            document.getElementById('disease').innerText = data.plant.status;
        }

        // 3. РЕКОМЕНДАЦИИ (ТОЛЬКО 4 ПАРАМЕТРА)
        if (data.limits) {
            document.getElementById('rec_temp').innerText = `${data.limits.temp_min} – ${data.limits.temp_max}°C`;
            document.getElementById('rec_hum').innerText = `${data.limits.hum_min} – ${data.limits.hum_max}%`;
            document.getElementById('rec_ec').innerText = `${data.limits.ec_min} – ${data.limits.ec_max}`;
            document.getElementById('rec_ph').innerText = `${data.limits.ph_min} – ${data.limits.ph_max}`;
        }

        // 4. ФОН
        if (data.background_url) {
            const bgElement = document.getElementById('main-screen');
            bgElement.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.1)), url('${data.background_url}')`;
        }
    } catch (e) {
        console.warn("Данные обновляются...");
    }
}

function updateClock() {
    const now = new Date();
    document.getElementById('real-time').innerText = now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    document.getElementById('current-date').innerText = now.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

setInterval(updateData, 5000);
setInterval(updateClock, 1000);
updateData(); updateClock();