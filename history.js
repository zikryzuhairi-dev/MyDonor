const donationCenters = [
    {
        name: "Hospital Sultanah Nur Zahirah (HSNZ)",
        type: "Hospital",
        lat: 5.32779752533563,
        lng: 103.15093232127515
    },
    {
        name: "Kuala Terengganu Health Clinic",
        type: "Donation Center",
        lat: 5.3214,
        lng: 103.1446
    },
    {
        name: "Hospital Pengajar Universiti Sultan Zainal Abidin (HPUniSZA)",
        type: "Teaching Hospital",
        lat: 5.402911042965901,
        lng: 103.08359076555145
    }
];

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("history-form");
    const historyList = document.getElementById("history-list");
    const locationInput = document.getElementById("donation-location");
    const nearestCenterBtn = document.getElementById("nearestCenterBtn");
    const locationStatus = document.getElementById("location-status");
    const suggestionList = document.getElementById("center-suggestions");

    donationCenters.forEach(center => {
        const option = document.createElement("option");
        option.value = center.name;
        suggestionList.appendChild(option);
    });

    function loadHistory() {
        historyList.innerHTML = "";
        const records = getRecords()
            .map((record, originalIndex) => ({ ...record, originalIndex }))
            .sort((a, b) => new Date(b.date) - new Date(a.date));

        if (records.length === 0) {
            historyList.innerHTML = `<p class="empty-state">No donation records yet.</p>`;
            return;
        }

        records.forEach(record => {
            const item = document.createElement("div");
            item.className = "history-item";
            item.innerHTML = `
                <div class="history-details">
                    <strong>${escapeHtml(record.location)}</strong>
                    <small>${formatDate(record.date)}</small>
                </div>
                <button class="btn-delete" data-index="${record.originalIndex}">Delete</button>
            `;
            historyList.appendChild(item);
        });

        document.querySelectorAll(".btn-delete").forEach(button => {
            button.addEventListener("click", deleteRecord);
        });
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const date = document.getElementById("donation-date").value;
        const location = locationInput.value.trim();

        const records = getRecords();
        records.push({ date, location });
        localStorage.setItem("mydonor_records", JSON.stringify(records));

        form.reset();
        locationStatus.textContent = "";
        loadHistory();
    });

    nearestCenterBtn.addEventListener("click", () => {
        if (!navigator.geolocation) {
            locationStatus.textContent = "Location is not supported on this browser.";
            return;
        }

        locationStatus.textContent = "Checking your location...";
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const nearest = findNearestCenter(
                    position.coords.latitude,
                    position.coords.longitude
                );

                locationInput.value = nearest.name;
                locationStatus.textContent = `Nearest suggestion: ${nearest.name} (${nearest.distance.toFixed(2)} km away).`;
            },
            () => {
                locationStatus.textContent = "Could not get your location. You can still choose a center from the suggestions.";
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            }
        );
    });

    function deleteRecord(e) {
        const index = Number(e.target.getAttribute("data-index"));
        const records = getRecords();

        records.splice(index, 1);
        localStorage.setItem("mydonor_records", JSON.stringify(records));

        loadHistory();
    }

    function getRecords() {
        return JSON.parse(localStorage.getItem("mydonor_records")) || [];
    }

    function findNearestCenter(userLat, userLng) {
        return donationCenters
            .map(center => ({
                ...center,
                distance: calculateDistance(userLat, userLng, center.lat, center.lng)
            }))
            .sort((a, b) => a.distance - b.distance)[0];
    }

    function calculateDistance(lat1, lon1, lat2, lon2) {
        const earthRadius = 6371;
        const dLat = toRadians(lat2 - lat1);
        const dLon = toRadians(lon2 - lon1);
        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(toRadians(lat1)) *
            Math.cos(toRadians(lat2)) *
            Math.sin(dLon / 2) *
            Math.sin(dLon / 2);

        return earthRadius * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    }

    function toRadians(degrees) {
        return degrees * (Math.PI / 180);
    }

    function formatDate(dateString) {
        const options = { year: "numeric", month: "long", day: "numeric" };
        return new Date(dateString).toLocaleDateString("en-US", options);
    }

    function escapeHtml(str) {
        return str
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    loadHistory();
});