/**
 * map-config.js
 * ─────────────────────────────────────────────────────────────
 * Campus Map Configuration — Building Data & Map Helpers
 * Update CAMPUS_CENTER with your actual campus coordinates
 * ─────────────────────────────────────────────────────────────
 */

(function () {
  'use strict';

  // ── Campus Center Coordinates ────────────────────────────────
  // ⚠️  Update these to your actual campus lat/lng
  const CAMPUS_CENTER = { lat: 20.1752, lng: 85.7066 }; // CUTM Bhubaneswar
  const DEFAULT_ZOOM  = 17;

  // ── Building Category Colors & Icons ────────────────────────
  const CATEGORIES = {
    academic:    { label: 'Academic',    color: '#1d4ed8', bg: '#dbeafe', icon: '🏛️' },
    facility:    { label: 'Facility',    color: '#059669', bg: '#d1fae5', icon: '🏢' },
    recreation:  { label: 'Recreation',  color: '#d97706', bg: '#fef3c7', icon: '⚽'  },
    residential: { label: 'Residential', color: '#7c3aed', bg: '#ede9fe', icon: '🏠' },
    admin:       { label: 'Admin',       color: '#be185d', bg: '#fce7f3', icon: '🏗️'  },
    emergency:   { label: 'Emergency',   color: '#dc2626', bg: '#fee2e2', icon: '🚨' },
  };

  // ── Campus Buildings Data ────────────────────────────────────
  // Each building has: id, name, category, lat, lng, floors, description, contact, hours, facilities
  const CAMPUS_BUILDINGS = [
    {
      id:          'aryabhatta-building',
      name:        'Aryabhatta Building',
      fullName:    'Aryabhatta Academic Building',
      category:    'academic',
      department:  'Computer Science & IT',
      lat:         20.1760,
      lng:         85.7060,
      floors:      5,
      description: 'Advanced academic building featuring state-of-the-art AI labs and software studios.',
      contact:     '+91 674 234 5001',
      hours:       'Mon–Sat: 8:00 AM – 8:00 PM',
      facilities:  ['AI Lab', 'Software Studio', 'Server Room'],
      icon:        '💻',
      color:       '#3b82f6',
      keywords:    ['aryabhatta', 'cse', 'computer', 'ai', 'software', 'lab'],
    },
    {
      id:          'madushudan-building',
      name:        'Madushudan Building',
      fullName:    'Madushudan Engineering Building',
      category:    'academic',
      department:  'Mechanical Engineering',
      lat:         20.1755,
      lng:         85.7070,
      floors:      5,
      description: 'Core engineering facility with heavy machinery and thermal labs for practical sessions.',
      contact:     '+91 674 234 5002',
      hours:       'Mon–Sat: 8:00 AM – 6:00 PM',
      facilities:  ['CAD/CAM', 'Machine Shop', 'Thermal Lab'],
      icon:        '⚙️',
      color:       '#f59e0b',
      keywords:    ['madushudan', 'mech', 'mechanical', 'machine', 'workshop'],
    },
    {
      id:          'kautilya-building',
      name:        'Kautilya Building',
      fullName:    'Kautilya Infrastructure Building',
      category:    'academic',
      department:  'Civil Engineering',
      lat:         20.1750,
      lng:         85.7065,
      floors:      5,
      description: 'Dedicated to structural and civil engineering with expansive hydraulics and survey labs.',
      contact:     '+91 674 234 5003',
      hours:       'Mon–Sat: 8:00 AM – 6:00 PM',
      facilities:  ['Structural Lab', 'Hydraulics', 'Survey Lab'],
      icon:        '🏗️',
      color:       '#8b5cf6',
      keywords:    ['kautilya', 'civil', 'structural', 'construction', 'survey'],
    },
    {
      id:          'maritime-building',
      name:        'Maritime Building',
      fullName:    'School of Maritime Studies',
      category:    'academic',
      department:  'Maritime Studies',
      lat:         20.1745,
      lng:         85.7075,
      floors:      5,
      description: 'Specialized building for maritime education equipped with marine simulators and digital classrooms.',
      contact:     '+91 674 234 5004',
      hours:       'Mon–Sat: 8:00 AM – 6:00 PM',
      facilities:  ['SOMS', 'Marine Equipments', 'Digital Classroom'],
      icon:        '⚓',
      color:       '#0284c7',
      keywords:    ['maritime', 'marine', 'navy', 'ship', 'soms'],
    },
    {
      id:          'library',
      name:        'Central Library',
      fullName:    'Central Digital Library',
      category:    'facility',
      department:  'Library Services',
      lat:         20.1758,
      lng:         85.7068,
      floors:      5,
      description: 'A massive 5-storey digital library housing extensive physical books and digital resources.',
      contact:     '+91 674 234 5005',
      hours:       'Mon–Sun: 7:00 AM – 10:00 PM',
      facilities:  ['1,00,000+ Books', 'Digital Resources', 'Reading Hall'],
      icon:        '📚',
      color:       '#10b981',
      keywords:    ['library', 'books', 'study', 'reading', 'research'],
    },
    {
      id:          'hostel',
      name:        'Hostel Complex',
      fullName:    'Student Hostel Complex',
      category:    'residential',
      department:  'Student Affairs',
      lat:         20.1740,
      lng:         85.7055,
      floors:      7,
      description: '7-storey modern residential complex for students featuring all essential amenities.',
      contact:     '+91 674 234 5006',
      hours:       'Open 24/7',
      facilities:  ['AC Rooms', 'Wi-Fi', 'Gym', 'Security'],
      icon:        '🏠',
      color:       '#7c3aed',
      keywords:    ['hostel', 'dormitory', 'accommodation', 'stay'],
    },
    {
      id:          'canteen',
      name:        'Central Canteen',
      fullName:    'Campus Central Canteen',
      category:    'facility',
      department:  'Student Affairs',
      lat:         20.1765,
      lng:         85.7065,
      floors:      1,
      description: 'Large dining facility providing multicuisine food options for students and staff.',
      contact:     '+91 674 234 5007',
      hours:       'Mon–Sun: 7:00 AM – 10:00 PM',
      facilities:  ['Multicuisine', '500+ Seating', 'Outdoor Dining'],
      icon:        '🍽️',
      color:       '#f97316',
      keywords:    ['canteen', 'food', 'mess', 'lunch', 'eat'],
    },
    {
      id:          'auditorium',
      name:        'Main Auditorium',
      fullName:    'Main Campus Auditorium',
      category:    'facility',
      department:  'Events & Culture',
      lat:         20.1752,
      lng:         85.7050,
      floors:      2,
      description: 'Grand auditorium with large seating capacity and advanced AV projection systems.',
      contact:     '+91 674 234 5008',
      hours:       'Mon–Sun: 8:00 AM – 10:00 PM',
      facilities:  ['2000 Seats', '4K Projection', 'Dolby Sound'],
      icon:        '🎭',
      color:       '#ec4899',
      keywords:    ['auditorium', 'hall', 'event', 'stage'],
    },
    {
      id:          'admin-office',
      name:        'Admin Office',
      fullName:    'Central Administrative Block',
      category:    'admin',
      department:  'Administration',
      lat:         20.1755,
      lng:         85.7062,
      floors:      3,
      description: 'Central hub for all university administrative and operational matters.',
      contact:     '+91 674 234 5009',
      hours:       'Mon–Fri: 9:00 AM – 5:00 PM',
      facilities:  ['Principal Office', 'Exam Cell', 'Admissions'],
      icon:        '🏛️',
      color:       '#be185d',
      keywords:    ['admin', 'office', 'principal', 'registrar', 'admissions'],
    },
    {
      id:          'playground',
      name:        'Sports Ground',
      fullName:    'Campus Sports Ground',
      category:    'recreation',
      department:  'Physical Education',
      lat:         20.1735,
      lng:         85.7070,
      floors:      1,
      description: 'Expansive outdoor complex for track, field, and team sports activities.',
      contact:     '+91 674 234 5010',
      hours:       'Mon–Sun: 5:30 AM – 8:00 PM',
      facilities:  ['Cricket', 'Football', 'Basketball', '400m Track'],
      icon:        '⚽',
      color:       '#16a34a',
      keywords:    ['sports', 'ground', 'playground', 'cricket', 'football'],
    },
    {
      id:          'parking',
      name:        'Parking Zone',
      fullName:    'Main Parking Zone',
      category:    'facility',
      department:  'Campus Security',
      lat:         20.1768,
      lng:         85.7075,
      floors:      1,
      description: 'Secure, CCTV-monitored parking space for two-wheelers and four-wheelers.',
      contact:     '+91 674 234 5011',
      hours:       'Open 24/7',
      facilities:  ['2-Wheeler', '4-Wheeler', 'CCTV Surveillance'],
      icon:        '🅿️',
      color:       '#6b7280',
      keywords:    ['parking', 'vehicle', 'car', 'bike'],
    },
    {
      id:          'cafeteria',
      name:        'Cafeteria',
      fullName:    'Campus Cafeteria & Fast Food',
      category:    'facility',
      department:  'Student Affairs',
      lat:         20.1762,
      lng:         85.7072,
      floors:      0,
      description: 'Open-air cafeteria area with diverse food stalls and seating sections.',
      contact:     '+91 674 234 5012',
      hours:       'Mon–Sun: 8:00 AM – 9:00 PM',
      facilities:  ['Food Stall', 'Restaurant', 'WOW Momo', 'Couples Area'],
      icon:        '☕',
      color:       '#d97706',
      keywords:    ['cafeteria', 'coffee', 'snack', 'food stall', 'momo'],
    },
    {
      id:          'gym',
      name:        'Gym',
      fullName:    'Campus Fitness Center & Gym',
      category:    'facility',
      department:  'Physical Education',
      lat:         20.1742,
      lng:         85.7058,
      floors:      1,
      description: 'Dedicated fitness center with standard cardio and weight-training equipment.',
      contact:     '+91 674 234 5013',
      hours:       'Mon–Sun: 6:00 AM – 9:00 PM',
      facilities:  ['Standard Equipments', 'Dedicated Cardio Section', 'Cable Section'],
      icon:        '🏋️',
      color:       '#9333ea',
      keywords:    ['gym', 'fitness', 'workout', 'weights', 'cardio'],
    },
  ];

  // ── Search Buildings ─────────────────────────────────────────
  function searchBuildings(query) {
    if (!query || query.trim() === '') return CAMPUS_BUILDINGS;
    const q = query.toLowerCase().trim();
    return CAMPUS_BUILDINGS.filter(b => {
      return (
        b.name.toLowerCase().includes(q)     ||
        b.fullName.toLowerCase().includes(q) ||
        b.department.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        (b.keywords || []).some(kw => kw.includes(q))
      );
    });
  }

  // ── Get Building by ID ───────────────────────────────────────
  function getBuildingById(id) {
    return CAMPUS_BUILDINGS.find(b => b.id === id) || null;
  }

  // ── Get Buildings by Category ────────────────────────────────
  function getBuildingsByCategory(category) {
    if (category === 'all') return CAMPUS_BUILDINGS;
    return CAMPUS_BUILDINGS.filter(b => b.category === category);
  }

  // ── Calculate Distance (Haversine formula) ───────────────────
  function calculateDistance(lat1, lng1, lat2, lng2) {
    const R    = 6371000; // Earth radius in metres
    const φ1   = lat1 * Math.PI / 180;
    const φ2   = lat2 * Math.PI / 180;
    const Δφ   = (lat2 - lat1) * Math.PI / 180;
    const Δλ   = (lng2 - lng1) * Math.PI / 180;
    const a    = Math.sin(Δφ/2) ** 2 + Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ/2) ** 2;
    const c    = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c; // metres
  }

  // ── Estimate Walking Time ────────────────────────────────────
  function estimateWalkTime(distanceMetres) {
    const avgWalkSpeedMps = 1.4; // ~5 km/h
    const seconds = distanceMetres / avgWalkSpeedMps;
    if (seconds < 60) return `${Math.round(seconds)} sec`;
    return `${Math.ceil(seconds / 60)} min`;
  }

  // ── Format Distance ──────────────────────────────────────────
  function formatDistance(metres) {
    if (metres < 1000) return `${Math.round(metres)} m`;
    return `${(metres / 1000).toFixed(1)} km`;
  }

  // ── Create Custom Map Marker SVG ─────────────────────────────
  function createMarkerSvg(color) {
    return {
      path: 'M12 0C7.58 0 4 3.58 4 8c0 5.5 8 14 8 14s8-8.5 8-14c0-4.42-3.58-8-8-8zm0 11a3 3 0 110-6 3 3 0 010 6z',
      fillColor:    color || '#1d4ed8',
      fillOpacity:  1,
      strokeColor:  '#fff',
      strokeWeight: 2,
      scale:        1.6,
      anchor:       { x: 12, y: 22 },
    };
  }

  // ── Initialize Google Map ────────────────────────────────────
  function initMap(containerId, options = {}) {
    const mapOptions = {
      center:           options.center || CAMPUS_CENTER,
      zoom:             options.zoom   || DEFAULT_ZOOM,
      mapTypeId:        'roadmap',
      disableDefaultUI: false,
      gestureHandling:  'greedy',
      styles: [
        { featureType: 'poi',    elementType: 'labels',    stylers: [{ visibility: 'off' }] },
        { featureType: 'transit', elementType: 'labels',   stylers: [{ visibility: 'off' }] },
        { featureType: 'water',   elementType: 'geometry', stylers: [{ color: '#a3d4f0' }] },
        { featureType: 'landscape', elementType: 'geometry', stylers: [{ color: '#f0f7e6' }] },
        { featureType: 'road',    elementType: 'geometry',  stylers: [{ color: '#fff' }] },
        { featureType: 'road',    elementType: 'geometry.stroke', stylers: [{ color: '#d6d6d6' }] },
      ],
      ...options.mapOptions,
    };

    return new google.maps.Map(document.getElementById(containerId), mapOptions);
  }

  // ── Add Building Markers ─────────────────────────────────────
  function addBuildingMarkers(map, buildings, onMarkerClick) {
    return (buildings || CAMPUS_BUILDINGS).map(building => {
      const cat    = CATEGORIES[building.category] || CATEGORIES.facility;
      const marker = new google.maps.Marker({
        position: { lat: building.lat, lng: building.lng },
        map,
        title:    building.name,
        icon:     createMarkerSvg(cat.color),
        animation: google.maps.Animation.DROP,
      });

      const infoWindow = new google.maps.InfoWindow({
        content: `
          <div style="min-width:180px;font-family:'Inter',sans-serif;padding:4px">
            <div style="font-size:1.4rem;margin-bottom:6px">${building.icon}</div>
            <strong style="font-size:0.95rem;color:#0f172a">${building.name}</strong>
            <p style="font-size:0.78rem;color:#64748b;margin:4px 0">${building.department}</p>
            <p style="font-size:0.75rem;color:#94a3b8;margin:0">🕐 ${building.hours}</p>
            <a href="building.html?id=${building.id}"
               style="display:inline-block;margin-top:10px;background:linear-gradient(135deg,#1e3a8a,#1d4ed8);
                      color:#fff;padding:6px 14px;border-radius:8px;font-size:0.8rem;font-weight:600;text-decoration:none">
              View Details →
            </a>
          </div>
        `,
        maxWidth: 240,
      });

      marker.addListener('click', () => {
        infoWindow.open(map, marker);
        if (typeof onMarkerClick === 'function') onMarkerClick(building);
      });

      return { marker, infoWindow, building };
    });
  }

  // ── Get Directions ───────────────────────────────────────────
  function getDirections(map, origin, destination, onResult) {
    const directionsService  = new google.maps.DirectionsService();
    const directionsRenderer = new google.maps.DirectionsRenderer({
      map,
      suppressMarkers: false,
      polylineOptions: { strokeColor: '#1d4ed8', strokeWeight: 5, strokeOpacity: 0.8 },
    });

    directionsService.route({
      origin,
      destination,
      travelMode: google.maps.TravelMode.WALKING,
    }, (result, status) => {
      if (status === 'OK') {
        directionsRenderer.setDirections(result);
        if (typeof onResult === 'function') onResult({ success: true, result });
      } else {
        if (typeof onResult === 'function') onResult({ success: false, status });
      }
    });

    return directionsRenderer;
  }

  // ── Export ───────────────────────────────────────────────────
  window.CampusNav.MapConfig = {
    CAMPUS_CENTER,
    DEFAULT_ZOOM,
    CATEGORIES,
    CAMPUS_BUILDINGS,
    searchBuildings,
    getBuildingById,
    getBuildingsByCategory,
    calculateDistance,
    estimateWalkTime,
    formatDistance,
    initMap,
    addBuildingMarkers,
    getDirections,
  };

  console.log('[MapConfig] Module loaded ✓ — ', CAMPUS_BUILDINGS.length, 'buildings');
})();
