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
  const CAMPUS_CENTER = { lat: 17.3850, lng: 78.4867 };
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
      id:          'cse-block',
      name:        'CSE Block',
      fullName:    'Computer Science & Engineering Block',
      category:    'academic',
      department:  'Computer Science & Engineering',
      lat:         17.3862,
      lng:         78.4873,
      floors:      4,
      description: 'State-of-the-art facility housing the CSE department with advanced computing labs, AI research centre, software development studios, and faculty offices. Features high-speed internet and 24/7 lab access for students.',
      contact:     '+91 40 2345 6789',
      hours:       'Mon–Sat: 8:00 AM – 8:00 PM | Sun: Closed',
      facilities:  ['AI Research Lab', 'Software Dev Studio', 'Server Room', 'Seminar Hall', 'Project Lab', '200+ Workstations'],
      icon:        '💻',
      color:       '#3b82f6',
      keywords:    ['cse', 'computer', 'cs', 'it', 'programming', 'coding'],
    },
    {
      id:          'mech-block',
      name:        'Mechanical Block',
      fullName:    'Mechanical Engineering Block',
      category:    'academic',
      department:  'Mechanical Engineering',
      lat:         17.3845,
      lng:         78.4880,
      floors:      3,
      description: 'Equipped with modern machine shops, CAD labs, fluid mechanics labs, and thermal engineering labs. Students gain hands-on experience with industry-grade equipment and CNC machines.',
      contact:     '+91 40 2345 6790',
      hours:       'Mon–Sat: 8:00 AM – 6:00 PM | Sun: Closed',
      facilities:  ['CAD/CAM Lab', 'Machine Shop', 'Thermal Lab', 'Fluid Dynamics Lab', 'Workshop'],
      icon:        '⚙️',
      color:       '#f59e0b',
      keywords:    ['mech', 'mechanical', 'engineering', 'machine', 'workshop'],
    },
    {
      id:          'civil-block',
      name:        'Civil Block',
      fullName:    'Civil Engineering Block',
      category:    'academic',
      department:  'Civil Engineering',
      lat:         17.3840,
      lng:         78.4865,
      floors:      3,
      description: 'Houses civil engineering labs including structural analysis, geotechnical, environmental, and transportation engineering. Features an outdoor testing yard and hydraulics laboratory.',
      contact:     '+91 40 2345 6791',
      hours:       'Mon–Sat: 8:00 AM – 6:00 PM | Sun: Closed',
      facilities:  ['Structural Lab', 'Geotechnical Lab', 'Hydraulics Lab', 'Survey Lab', 'AutoCAD Lab'],
      icon:        '🏗️',
      color:       '#8b5cf6',
      keywords:    ['civil', 'structural', 'construction', 'survey'],
    },
    {
      id:          'library',
      name:        'Central Library',
      fullName:    'Dr. APJ Abdul Kalam Central Library',
      category:    'facility',
      department:  'Library & Information Centre',
      lat:         17.3858,
      lng:         78.4858,
      floors:      5,
      description: 'A 5-storey digital library housing 1,00,000+ books, 500+ e-journals, and dedicated reading zones. Features a digital resource centre, group study rooms, rare book collection, and 24/7 online access.',
      contact:     '+91 40 2345 6792',
      hours:       'Mon–Sat: 7:00 AM – 10:00 PM | Sun: 9:00 AM – 5:00 PM',
      facilities:  ['1,00,000+ Books', 'Digital Resource Centre', 'Group Study Rooms', 'E-Journal Access', 'Reading Hall'],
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
      lat:         17.3828,
      lng:         78.4870,
      floors:      7,
      description: 'Four modern hostel blocks (Boys: A, B, C; Girls: D) with air-conditioned rooms, Wi-Fi, gym, common rooms, and 24/7 security. Capacity of 2,000 students.',
      contact:     '+91 40 2345 6793',
      hours:       'Open 24/7',
      facilities:  ['AC Rooms', 'Wi-Fi', 'Gymnasium', 'Common Room', 'Laundry', 'Security'],
      icon:        '🏠',
      color:       '#7c3aed',
      keywords:    ['hostel', 'dormitory', 'accommodation', 'residence', 'stay'],
    },
    {
      id:          'canteen',
      name:        'Central Canteen',
      fullName:    'Campus Central Canteen & Food Court',
      category:    'facility',
      department:  'Student Affairs',
      lat:         17.3853,
      lng:         78.4862,
      floors:      1,
      description: 'A large food court serving multicuisine meals, fast food, beverages, and snacks. Features indoor and outdoor seating for 500+ students. Separate vegetarian and non-vegetarian counters.',
      contact:     '+91 40 2345 6794',
      hours:       'Mon–Sun: 7:00 AM – 10:00 PM',
      facilities:  ['Multicuisine Food', 'Vegetarian Counter', 'Non-Veg Counter', '500+ Seating', 'Outdoor Dining'],
      icon:        '🍽️',
      color:       '#f97316',
      keywords:    ['canteen', 'food', 'mess', 'cafeteria', 'eat', 'lunch', 'dinner'],
    },
    {
      id:          'auditorium',
      name:        'Main Auditorium',
      fullName:    'Vivekananda Convention & Auditorium Centre',
      category:    'facility',
      department:  'Events & Culture',
      lat:         17.3860,
      lng:         78.4848,
      floors:      2,
      description: 'A 2,000-seat state-of-the-art auditorium used for convocations, cultural festivals, seminars, and guest lectures. Features 4K projection, Dolby sound, green rooms, and live streaming capabilities.',
      contact:     '+91 40 2345 6795',
      hours:       'Mon–Sun: 8:00 AM – 10:00 PM (bookings required)',
      facilities:  ['2000 Seating', '4K Projection', 'Dolby Sound', 'Green Room', 'Live Streaming'],
      icon:        '🎭',
      color:       '#ec4899',
      keywords:    ['auditorium', 'hall', 'convention', 'event', 'stage', 'cultural'],
    },
    {
      id:          'admin-office',
      name:        'Admin Office',
      fullName:    'Administrative Block',
      category:    'admin',
      department:  'Administration',
      lat:         17.3855,
      lng:         78.4865,
      floors:      3,
      description: 'Central administrative hub housing the Principal office, Registrar, Examination Cell, Finance Department, HR, Admissions, and Student Services. All campus administrative matters handled here.',
      contact:     '+91 40 2345 6796',
      hours:       'Mon–Fri: 9:00 AM – 5:00 PM | Sat: 9:00 AM – 1:00 PM',
      facilities:  ['Principal Office', 'Examination Cell', 'Finance Dept', 'Admissions', 'Student Services'],
      icon:        '🏛️',
      color:       '#be185d',
      keywords:    ['admin', 'office', 'principal', 'registrar', 'examination', 'fees'],
    },
    {
      id:          'playground',
      name:        'Sports Ground',
      fullName:    'Campus Sports Complex & Ground',
      category:    'recreation',
      department:  'Physical Education',
      lat:         17.3835,
      lng:         78.4855,
      floors:      1,
      description: 'Large outdoor sports complex with a 400m athletics track, cricket ground, football field, basketball courts, tennis courts, volleyball court, and an indoor badminton hall.',
      contact:     '+91 40 2345 6797',
      hours:       'Mon–Sun: 5:30 AM – 8:00 PM',
      facilities:  ['Cricket Ground', 'Football Field', '400m Track', 'Basketball Court', 'Tennis Court', 'Indoor Badminton'],
      icon:        '⚽',
      color:       '#16a34a',
      keywords:    ['sports', 'ground', 'playground', 'cricket', 'football', 'basketball', 'gym'],
    },
    {
      id:          'parking',
      name:        'Parking Zone',
      fullName:    'Main Campus Parking Area',
      category:    'facility',
      department:  'Campus Security',
      lat:         17.3845,
      lng:         78.4845,
      floors:      1,
      description: 'Multi-zone parking area near the main gate with designated spaces for two-wheelers, four-wheelers, faculty vehicles, and visitors. Managed by campus security with CCTV surveillance.',
      contact:     '+91 40 2345 6798',
      hours:       'Open 24/7 | Security: 6:00 AM – 10:00 PM',
      facilities:  ['2-Wheeler Zone', '4-Wheeler Zone', 'Faculty Parking', 'Visitor Parking', 'CCTV Surveillance'],
      icon:        '🅿️',
      color:       '#6b7280',
      keywords:    ['parking', 'vehicle', 'two-wheeler', 'four-wheeler', 'car', 'bike'],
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
