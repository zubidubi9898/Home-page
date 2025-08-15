    function updateClock() {
      const now = new Date();
      const h = String(now.getHours()).padStart(2, '0');
      const m = String(now.getMinutes()).padStart(2, '0');
      const s = String(now.getSeconds()).padStart(2, '0');
      
      document.getElementById('hours').textContent = h;
      document.getElementById('minutes').textContent = m;
      document.getElementById('seconds').textContent = s;
    }
    setInterval(updateClock, 1000);
    updateClock();
    const monthYear = document.getElementById("monthYear");
    const calendarDays = document.getElementById("calendarDays");
    let currentDate = new Date();
    
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    
    function renderCalendar(date) {
      calendarDays.innerHTML = "";
      monthYear.textContent = date.toLocaleString("default", { month: "long", year: "numeric" });
      
      // Add day names
      dayNames.forEach(day => {
        const dayName = document.createElement("div");
        dayName.classList.add("calendar-day-name");
        dayName.textContent = day;
        calendarDays.appendChild(dayName);
      });
      
      let firstDay = new Date(date.getFullYear(), date.getMonth(), 1).getDay();
      let lastDate = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
      let today = new Date();
      
      // Empty slots before first day
      for (let i = 0; i < firstDay; i++) {
        const empty = document.createElement("div");
        calendarDays.appendChild(empty);
      }
      
      // Days in month
      for (let day = 1; day <= lastDate; day++) {
        const dayElement = document.createElement("div");
        dayElement.classList.add("calendar-day");
        dayElement.textContent = day;
        
        if (
          day === today.getDate() &&
          date.getMonth() === today.getMonth() &&
          date.getFullYear() === today.getFullYear()
        ) {
          dayElement.classList.add("today");
        }
        
        calendarDays.appendChild(dayElement);
      }
    }
    
    document.getElementById("prevMonth").addEventListener("click", () => {
      currentDate.setMonth(currentDate.getMonth() - 1);
      renderCalendar(currentDate);
    });
    
    document.getElementById("nextMonth").addEventListener("click", () => {
      currentDate.setMonth(currentDate.getMonth() + 1);
      renderCalendar(currentDate);
    });
    
    renderCalendar(currentDate);
    async function fetchWeather() {
      const lat = 23.2599; // Bhopal latitude
      const lon = 77.4126; // Bhopal longitude
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&temperature_unit=celsius`;
      
      try {
        const res = await fetch(url);
        const data = await res.json();
        if (data.current_weather) {
          const temp = data.current_weather.temperature.toFixed(0);
          const desc = `Weather Code: ${data.current_weather.weathercode}`;
          document.getElementById('weatherTemp').textContent = `${temp}°C`;
          document.getElementById('weatherDesc').textContent = desc;
        } else {
          throw new Error('No weather data');
        }
      } catch (e) {
        document.getElementById('weatherDesc').textContent = 'Error loading';
      }
    }
    
    document.getElementById('reloadBtn').addEventListener('click', fetchWeather);
    
    // Initial load
    fetchWeather();
    async function fetchNews() {
      const rssUrl = 'https://www.hindustantimes.com/feeds/rss/cities/bhopal-news/rssfeed.xml';
      try {
        const res = await fetch('https://api.allorigins.win/raw?url=' + encodeURIComponent(rssUrl));
        const text = await res.text();
        const parser = new DOMParser();
        const xml = parser.parseFromString(text, "application/xml");
        const items = xml.querySelectorAll("item");
        const list = document.getElementById("newsList");
        list.innerHTML = "";
        
        items.forEach((item, idx) => {
          if (idx >= 5) return;
          const title = item.querySelector("title").textContent;
          const link = item.querySelector("link").textContent;
          const li = document.createElement("li");
          li.classList.add("news-item");
          li.innerHTML = `<a href="${link}" target="_blank">${title}</a>`;
          list.appendChild(li);
        });
      } catch (e) {
        document.getElementById("newsList").innerHTML = "<li>Error loading news</li>";
      }
    }
    
    document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('searchForm');
    const searchBox = document.getElementById('searchBox');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let query = searchBox.value.trim();
        if (query) {
            window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
        }
    });
});