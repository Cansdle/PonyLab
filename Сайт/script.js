async function updateData() {
    try {
        const response = await fetch('GET_state.json');
        if (!response.ok) throw new Error('JSON Error');
        const data = await response.json();
        
        // 1. Обновление датчиков
        const sensors = {
            'ph': data.sensors.ph, 
            'ec': data.sensors.ec, 
            'temp_sol': data.sensors.temp_sol + " °C",
            'water_level': data.sensors.level, 
            'temp_air': data.sensors.temp_air + " °C",
            'humidity': data.sensors.humidity + " %", 
            'co2': data.sensors.co2 + " ppm", 
            'light': data.sensors.light + " лк"
        };
        for (let id in sensors) {
            if (document.getElementById(id)) document.getElementById(id).innerText = sensors[id];
        }

        // 2. Анализ роста
        document.getElementById('growth_stage').innerText = data.plant.stage;
        document.getElementById('health_val').innerText = data.plant.health + "%";
        document.getElementById('health_fill').style.width = data.plant.health + "%";
        document.getElementById('disease').innerText = data.plant.status;

        // 3. Рекомендации
        document.getElementById('rec_temp').innerText = `${data.limits.temp_min}–${data.limits.temp_max}°C`;
        document.getElementById('rec_hum').innerText = `${data.limits.hum_min}–${data.limits.hum_max}%`;
        document.getElementById('rec_ec').innerText = `${data.limits.ec_min}–${data.limits.ec_max}`;
        document.getElementById('rec_ph').innerText = `${data.limits.ph_min}–${data.limits.ph_max}`;

        // 4. Обновление центрального фото (оставляем из JSON)
        if (data.plant_photo) {
            document.getElementById('bottom_photo').innerHTML = `<img src="${data.plant_photo}" onerror="this.style.display='none'" alt="Plant">`;
        }

        // БЛОК С ФОНОМ УДАЛЕН — теперь фон берется только из CSS

    } catch (e) { 
        console.error("Update fail:", e); 
    }
}

function updateClock() {
    const now = new Date();
    document.getElementById('real-time').innerText = now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    document.getElementById('current-date').innerText = now.toLocaleDateString('ru-RU', { 
        day: '2-digit', 
        month: '2-digit',
        year: 'numeric' 
    });
}

setInterval(updateData, 5000);
setInterval(updateClock, 1000);
updateData(); 
updateClock();