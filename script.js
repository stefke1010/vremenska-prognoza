const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const errorMsg = document.getElementById('error-msg');
const weatherInfo = document.getElementById('weather-info');
const weatherScene = document.getElementById('weather-scene');
const weeklyList = document.getElementById('weekly-list');

const cityNameEl = document.getElementById('city-name');
const tempEl = document.getElementById('temperature');
const descEl = document.getElementById('description');
const windEl = document.getElementById('wind');
const humidityEl = document.getElementById('humidity');

const scenes = {
  sunny: '<svg viewBox="0 0 220 160"><g class="sun-rays" stroke="#fde047" stroke-width="4" stroke-linecap="round"><line x1="110" y1="20" x2="110" y2="34"/><line x1="110" y1="126" x2="110" y2="140"/><line x1="50" y1="80" x2="64" y2="80"/><line x1="156" y1="80" x2="170" y2="80"/><line x1="68" y1="38" x2="78" y2="48"/><line x1="142" y1="112" x2="152" y2="122"/><line x1="152" y1="38" x2="142" y2="48"/><line x1="78" y1="112" x2="68" y2="122"/></g><circle cx="110" cy="80" r="32" fill="#facc15"/><circle cx="100" cy="74" r="3" fill="#713f12"/><circle cx="120" cy="74" r="3" fill="#713f12"/><path d="M 101 86 Q 110 95 119 86" stroke="#713f12" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',
  night: '<svg viewBox="0 0 220 160"><circle cx="65" cy="45" r="2" fill="#fde047"/><circle cx="155" cy="40" r="2.5" fill="#fde047"/><circle cx="165" cy="85" r="2" fill="#fde047"/><circle cx="55" cy="100" r="2.5" fill="#fde047"/><path d="M 118 48 A 32 32 0 1 0 144 98 A 26 26 0 1 1 118 48 Z" fill="#fef08a"/></svg>',
  cloudy: '<svg viewBox="0 0 220 160"><circle cx="80" cy="60" r="22" fill="#facc15"/><g class="cloud-move"><path d="M 65 115 H 155 A 22 22 0 0 0 152 71 A 30 30 0 0 0 95 63 A 25 25 0 0 0 65 115 Z" fill="#f1f5f9"/></g></svg>',
  rainy: '<svg viewBox="0 0 220 160"><g stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"><line class="rain-drop-1" x1="55" y1="15" x2="50" y2="27"/><line class="rain-drop-2" x1="85" y1="10" x2="80" y2="22"/><line class="rain-drop-3" x1="145" y1="15" x2="140" y2="27"/><line class="rain-drop-1" x1="170" y1="20" x2="165" y2="32"/><line class="rain-drop-2" x1="65" y1="65" x2="60" y2="77"/><line class="rain-drop-3" x1="160" y1="60" x2="155" y2="72"/></g><path d="M 68 72 C 68 38, 148 38, 148 72 Q 128 65 108 72 Q 88 65 68 72 Z" fill="#ef4444"/><path d="M 108 72 V 118 A 6 6 0 0 1 96 118" stroke="#cbd5e1" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="118" cy="86" r="8" fill="#fde68a"/><path d="M 106 125 L 111 97 H 125 L 130 125 Z" fill="#3b82f6"/><line x1="114" y1="125" x2="112" y2="146" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/><line x1="122" y1="125" x2="124" y2="146" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/><line x1="112" y1="102" x2="108" y2="110" stroke="#fde68a" stroke-width="3.5" stroke-linecap="round"/><line x1="40" y1="148" x2="180" y2="148" stroke="#64748b" stroke-width="2" stroke-linecap="round"/></svg>',
  snowy: '<svg viewBox="0 0 220 160"><g fill="#ffffff"><circle class="snow-flake-1" cx="60" cy="25" r="3"/><circle class="snow-flake-2" cx="155" cy="20" r="3.5"/><circle class="snow-flake-3" cx="80" cy="50" r="2.5"/><circle class="snow-flake-1" cx="145" cy="55" r="3"/></g><circle cx="110" cy="122" r="22" fill="#f8fafc"/><circle cx="110" cy="90" r="16" fill="#f8fafc"/><circle cx="110" cy="66" r="12" fill="#f8fafc"/><circle cx="106" cy="63" r="1.8" fill="#0f172a"/><circle cx="114" cy="63" r="1.8" fill="#0f172a"/><polygon points="110,66 122,68 110,70" fill="#f97316"/><rect x="97" y="76" width="26" height="5" rx="2" fill="#ef4444"/><line x1="94" y1="88" x2="76" y2="76" stroke="#78350f" stroke-width="3" stroke-linecap="round"/><line x1="126" y1="88" x2="144" y2="76" stroke="#78350f" stroke-width="3" stroke-linecap="round"/><line x1="40" y1="144" x2="180" y2="144" stroke="#e2e8f0" stroke-width="3" stroke-linecap="round"/></svg>',
  stormy: '<svg viewBox="0 0 220 160"><path d="M 60 95 H 160 A 24 24 0 0 0 156 47 A 32 32 0 0 0 94 39 A 27 27 0 0 0 60 95 Z" fill="#475569"/><polygon class="lightning-bolt" points="112,88 98,116 112,116 104,144 128,108 114,108" fill="#facc15"/></svg>'
};

const miniIcons = {
  sunny: '<svg viewBox="0 0 24 24" fill="#facc15"><circle cx="12" cy="12" r="6"/></svg>',
  cloudy: '<svg viewBox="0 0 24 24" fill="#e2e8f0"><path d="M6 18h12a4 4 0 0 0 .5-7.97A5.5 5.5 0 0 0 7.7 8.6 4.5 4.5 0 0 0 6 18z"/></svg>',
  rainy: '<svg viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"><path d="M6 15h11a3.5 3.5 0 0 0 .4-6.97A4.8 4.8 0 0 0 7.5 6.8 4 4 0 0 0 6 15z" fill="#cbd5e1" stroke="none"/><line x1="8" y1="18" x2="7" y2="21"/><line x1="12" y1="18" x2="11" y2="21"/><line x1="16" y1="18" x2="15" y2="21"/></svg>',
  snowy: '<svg viewBox="0 0 24 24" fill="#ffffff"><circle cx="8" cy="12" r="2"/><circle cx="16" cy="10" r="2"/><circle cx="12" cy="17" r="2"/></svg>',
  stormy: '<svg viewBox="0 0 24 24" fill="#facc15"><polygon points="13,2 6,14 12,14 10,22 18,10 12,10"/></svg>'
};

function getWeatherState(code, isDay, snowfall, rain) {
  if ((snowfall && snowfall > 0) || (code >= 71 && code <= 77) || (code >= 85 && code <= 86)) {
    return { text: 'Снег', short: 'Снег', theme: 'snowy', scene: scenes.snowy, mini: miniIcons.snowy };
  }
  if ((rain && rain > 0) || (code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    return { text: 'Кишовито време', short: 'Киша', theme: 'rainy', scene: scenes.rainy, mini: miniIcons.rainy };
  }
  if (code >= 95) {
    return { text: 'Олуја са грмљавином', short: 'Олуја', theme: 'stormy', scene: scenes.stormy, mini: miniIcons.stormy };
  }
  if (code === 0) {
    if (isDay === 0) {
      return { text: 'Ведра ноћ', short: 'Ведро', theme: 'rainy', scene: scenes.night, mini: miniIcons.sunny };
    }
    return { text: 'Ведро и сунчано', short: 'Сунчано', theme: 'sunny', scene: scenes.sunny, mini: miniIcons.sunny };
  }
  if (code >= 1 && code <= 3) {
    return { text: 'Делимично облачно', short: 'Облачно', theme: 'cloudy', scene: scenes.cloudy, mini: miniIcons.cloudy };
  }
  if (code >= 45 && code <= 48) {
    return { text: 'Магла', short: 'Магла', theme: 'cloudy', scene: scenes.cloudy, mini: miniIcons.cloudy };
  }
  return { text: 'Променљиво', short: 'Променљиво', theme: 'cloudy', scene: scenes.cloudy, mini: miniIcons.cloudy };
}

function getDayName(dateString, index) {
  if (index === 0) return 'Данас';
  if (index === 1) return 'Сутра';
  const days = ['Недеља', 'Понедељак', 'Уторак', 'Среда', 'Четвртак', 'Петак', 'Субота'];
  const date = new Date(dateString + 'T00:00:00');
  return days.at(date.getDay());
}

function renderWeekly(daily) {
  weeklyList.innerHTML = '';
  for (let i = 0; i < daily.time.length; i++) {
    const dayState = getWeatherState(daily.weather_code.at(i), 1, 0, 0);
    const dayLabel = getDayName(daily.time.at(i), i);
    const minTemp = Math.round(daily.temperature_2m_min.at(i));
    const maxTemp = Math.round(daily.temperature_2m_max.at(i));

    const row = document.createElement('div');
    row.className = 'day-row';
    row.innerHTML =
      '<span class="day-name">' + dayLabel + '</span>' +
      '<div class="day-icon">' + dayState.mini + '<span>' + dayState.short + '</span></div>' +
      '<div class="day-temps"><span class="temp-min">' + minTemp + '°</span>' + maxTemp + '°</div>';

    weeklyList.appendChild(row);
  }
}

async function fetchLocation(query) {
  const geoHost = ['photon', 'komoot', 'io'].join('.');
  const apiUrl = new URL('https://' + geoHost + '/api/');
  apiUrl.searchParams.set('q', query.trim());
  apiUrl.searchParams.set('limit', '1');

  const res = await fetch(apiUrl.href);
  const data = await res.json();

  if (data.features && data.features.length > 0) {
    const item = data.features.at(0);
    const coords = item.geometry.coordinates;
    const props = item.properties;
    const titleParts = [props.name, props.city || props.county || props.state, props.country].filter(Boolean);
    const uniqueParts = titleParts.filter(function(val, idx, arr) {
      return arr.indexOf(val) === idx;
    });

    return {
      longitude: coords.at(0),
      latitude: coords.at(1),
      title: uniqueParts.join(', ')
    };
  }
  return null;
}

async function getWeather(place) {
  try {
    errorMsg.classList.add('hidden');
    const location = await fetchLocation(place);

    if (!location) {
      weatherInfo.classList.add('hidden');
      errorMsg.classList.remove('hidden');
      return;
    }

    const weatherHost = ['api', 'open-meteo', 'com'].join('.');
    const weatherUrl = new URL('https://' + weatherHost + '/v1/forecast');
    weatherUrl.searchParams.set('latitude', location.latitude);
    weatherUrl.searchParams.set('longitude', location.longitude);
    weatherUrl.searchParams.set('current', 'temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,is_day,snowfall,rain');
    weatherUrl.searchParams.set('daily', 'weather_code,temperature_2m_max,temperature_2m_min');
    weatherUrl.searchParams.set('models', 'icon_seamless');
    weatherUrl.searchParams.set('timezone', 'auto');

    const weatherRes = await fetch(weatherUrl.href);
    const weatherData = await weatherRes.json();
    const current = weatherData.current;

    const state = getWeatherState(current.weather_code, current.is_day, current.snowfall, current.rain);

    document.body.className = state.theme;
    weatherScene.innerHTML = state.scene;
    cityNameEl.textContent = location.title;

    tempEl.textContent = Math.round(current.temperature_2m);
    const feelsLike = Math.round(current.apparent_temperature);
    descEl.textContent = state.text + ' (Субјективни осећај: ' + feelsLike + '°C)';
    windEl.textContent = current.wind_speed_10m + ' km/h';
    humidityEl.textContent = current.relative_humidity_2m + '%';

renderWeekly(weatherData.daily);
weatherInfo.classList.remove('hidden');
} catch (error) {
console.error('Грешка при учитавању прогнозе:', error);
weatherInfo.classList.add('hidden');
errorMsg.classList.remove('hidden');
}
}
searchBtn.addEventListener('click', function() {
const place = cityInput.value.trim();
if (place) getWeather(place);
});
cityInput.addEventListener('keypress', function(e) {
if (e.key === 'Enter') {
const place = cityInput.value.trim();
if (place) getWeather(place);
}
});
getWeather('Стублине');
