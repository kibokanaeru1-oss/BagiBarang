/**
 * 1. FUNGSI GPS & AUTOCOMPLETE
 */
function getLocation() {
    const locationStatus = document.getElementById('location-display');
    const gpsIcon = document.getElementById('gps-icon');
    const gpsButton = document.getElementById('gps-button');
    
    if (gpsIcon) {
        gpsIcon.classList.remove('fa-crosshairs');
        gpsIcon.classList.add('fa-circle-notch', 'animate-spin-custom');
    }
    if (gpsButton) gpsButton.disabled = true;
    
    locationStatus.innerText = "⏳ Sedang mengakses GPS...";

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                stopLoading();
                locationStatus.innerHTML = `<span class="text-green-600 font-bold">📍 Lokasi aktif:</span> ${lat.toFixed(4)}, ${lng.toFixed(4)}`;
            },
            () => {
                stopLoading();
                alert("Gagal mengambil lokasi.");
                locationStatus.innerText = "Gagal akses GPS";
            },
            { timeout: 10000 }
        );
    } else {
        stopLoading();
        alert("Browser tidak mendukung GPS.");
    }

    function stopLoading() {
        if (gpsIcon) {
            gpsIcon.classList.remove('fa-circle-notch', 'animate-spin-custom');
            gpsIcon.classList.add('fa-crosshairs');
        }
        if (gpsButton) gpsButton.disabled = false;
    }
}

/**
 * 2. FUNGSI FILTER BARANG
 */
function filterBarang(tipe) {
    const cards = document.querySelectorAll('.card-shadow');
    const locationStatus = document.getElementById('location-display');
    
    locationStatus.innerText = `Menampilkan kategori: ${tipe}`;

    cards.forEach(card => {
        const label = card.innerText.toUpperCase();
        if (tipe === 'Semua') {
            card.style.display = 'block';
        } else if (label.includes(tipe.toUpperCase())) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

/**
 * 3. FUNGSI PASANG IKLAN
 */
function bukaFormIklan() {
    const konfirmasi = confirm("Apakah Anda ingin mulai berbagi barang hari ini?");
    if (konfirmasi) {
        const judul = prompt("Masukkan nama barang yang ingin didonasikan/barter:");
        if (judul) {
            alert(`Terima kasih! Barang "${judul}" sedang dalam proses verifikasi.`);
        }
    }
}

/**
 * 4. FUNGSI LIHAT DETAIL (Untuk Donasi)
 */
function lihatDetail(namaBarang) {
    alert(`Menampilkan detail untuk: ${namaBarang}\n\nStatus: Tersedia\nKondisi: Layak Pakai\n\nSilakan hubungi pemberi donasi melalui fitur chat (Segera Hadir).`);
}

/**
 * 5. FUNGSI TAWARKAN (Untuk Barter)
 */
function tawarkanBarter(namaBarang) {
    const penawaran = prompt(`Anda ingin menukar "${namaBarang}" dengan apa?`);
    if (penawaran) {
        alert(`Penawaran Anda ("${penawaran}") telah dikirim ke pemilik barang. Tunggu balasan di menu Notifikasi.`);
    }
}

/**
 * 6. FUNGSI INISIALISASI AUTOCOMPLETE
 */
function initAutocomplete() {
    const input = document.getElementById('location-input');
    if (!input) return;

    const autocomplete = new google.maps.places.Autocomplete(input);
    autocomplete.addListener('place_changed', function() {
        const place = autocomplete.getPlace();
        const locationStatus = document.getElementById('location-display');
        if (locationStatus) {
            locationStatus.innerHTML = `<span class="text-blue-600 font-bold">📍 Lokasi:</span> ${place.formatted_address}`;
        }
    });
}

/**
 * INISIALISASI SAAT HALAMAN SIAP
 */
window.onload = function() {
    if (typeof google !== 'undefined') {
        initAutocomplete();
    }

    const btnIklan = document.querySelector('button.bg-green-600');
    if (btnIklan) {
        btnIklan.onclick = bukaFormIklan;
    }
};
