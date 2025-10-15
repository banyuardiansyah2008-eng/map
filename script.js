let map;
let marker;
let service;

// Fungsi ini dipanggil saat Google Maps API selesai dimuat
function initMap() {
    // Inisialisasi peta dengan lokasi awal (Jakarta)
    const jakarta = { lat: -6.2088, lng: 106.8456 };
    map = new google.maps.Map(document.getElementById('map'), {
        center: jakarta,
        zoom: 12,
        styles: [
            {
                featureType: "poi",
                elementType: "labels",
                stylers: [{ visibility: "off" }] // Menyembunyikan label POI agar peta lebih bersih
            }
        ]
    });

    // Inisialisasi Places Service untuk pencarian
    service = new google.maps.places.PlacesService(map);

    // Event listener untuk tombol pencarian
    document.getElementById('search-button').addEventListener('click', performSearch);
    
    // Event listener untuk menekan 'Enter' di kotak pencarian
    document.getElementById('search-input').addEventListener('keydown', function(event) {
        if (event.key === 'Enter') {
            performSearch();
        }
    });
}

function performSearch() {
    const query = document.getElementById('search-input').value;
    if (!query) {
        alert('Silakan masukkan lokasi yang ingin dicari.');
        return;
    }

    const request = {
        query: query,
        fields: ['name', 'geometry', 'formatted_address'],
    };

    // Melakukan pencarian menggunakan Places Service
    service.textSearch(request, (results, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK && results) {
            const place = results[0]; // Ambil hasil pertama

            // Hapus marker sebelumnya jika ada
            if (marker) {
                marker.setMap(null);
            }

            // Buat marker baru di lokasi hasil pencarian
            marker = new google.maps.Marker({
                map: map,
                position: place.geometry.location,
                title: place.name
            });

            // Pusatkan peta ke lokasi baru dan zoom lebih dekat
            map.setCenter(place.geometry.location);
            map.setZoom(16);

            // Buat jendela info (InfoWindow) untuk menampilkan detail
            const infoWindow = new google.maps.InfoWindow({
                content: `
                    <div style="padding: 10px;">
                        <strong>${place.name}</strong><br>
                        <span>${place.formatted_address}</span>
                    </div>
                `
            });

            // Tampilkan InfoWindow saat marker diklik
            marker.addListener('click', () => {
                infoWindow.open(map, marker);
            });

            // Tampilkan InfoWindow secara otomatis setelah pencarian
            infoWindow.open(map, marker);

        } else {
            alert('Lokasi tidak ditemukan. Coba kata kunci yang lebih spesifik.');
        }
    });
}