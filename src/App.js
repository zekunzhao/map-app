import React, { useState, useEffect, useRef } from 'react';
import { MapPin, User, Utensils, X, Mail, BookOpen, Briefcase, Plus, ExternalLink, Download, Upload, Trash2, Search, ZoomIn, ZoomOut, Edit, Loader } from 'lucide-react';

// Database Manager - handles all data persistence
const DB = {
  PEOPLE_KEY: 'mapApp_people',
  RESTAURANTS_KEY: 'mapApp_restaurants',
  
  loadPeople: () => {
    try {
      const data = localStorage.getItem(DB.PEOPLE_KEY);
      return data ? JSON.parse(data) : DB.getDefaultPeople();
    } catch (error) {
      console.error('Error loading people:', error);
      return DB.getDefaultPeople();
    }
  },
  
  savePeople: (people) => {
    try {
      localStorage.setItem(DB.PEOPLE_KEY, JSON.stringify(people));
      return true;
    } catch (error) {
      console.error('Error saving people:', error);
      return false;
    }
  },
  
  loadRestaurants: () => {
    try {
      const data = localStorage.getItem(DB.RESTAURANTS_KEY);
      return data ? JSON.parse(data) : DB.getDefaultRestaurants();
    } catch (error) {
      console.error('Error loading restaurants:', error);
      return DB.getDefaultRestaurants();
    }
  },
  
  saveRestaurants: (restaurants) => {
    try {
      localStorage.setItem(DB.RESTAURANTS_KEY, JSON.stringify(restaurants));
      return true;
    } catch (error) {
      console.error('Error saving restaurants:', error);
      return false;
    }
  },
  
  addPerson: (person) => {
    const people = DB.loadPeople();
    people.push(person);
    return DB.savePeople(people);
  },
  
  updatePerson: (id, updatedPerson) => {
    const people = DB.loadPeople();
    const index = people.findIndex(p => p.id === id);
    if (index !== -1) {
      people[index] = { ...people[index], ...updatedPerson };
      return DB.savePeople(people);
    }
    return false;
  },
  
  addRestaurant: (restaurant) => {
    const restaurants = DB.loadRestaurants();
    restaurants.push(restaurant);
    return DB.saveRestaurants(restaurants);
  },
  
  updateRestaurant: (id, updatedRestaurant) => {
    const restaurants = DB.loadRestaurants();
    const index = restaurants.findIndex(r => r.id === id);
    if (index !== -1) {
      restaurants[index] = { ...restaurants[index], ...updatedRestaurant };
      return DB.saveRestaurants(restaurants);
    }
    return false;
  },
  
  deletePerson: (id) => {
    const people = DB.loadPeople().filter(p => p.id !== id);
    return DB.savePeople(people);
  },
  
  deleteRestaurant: (id) => {
    const restaurants = DB.loadRestaurants().filter(r => r.id !== id);
    return DB.saveRestaurants(restaurants);
  },
  
  clearAll: () => {
    localStorage.removeItem(DB.PEOPLE_KEY);
    localStorage.removeItem(DB.RESTAURANTS_KEY);
  },
  
  getDefaultPeople: () => [
    {
      id: 'p1',
      type: 'person',
      name: 'Dr. Sarah Chen',
      university: 'Stanford University',
      address: '450 Serra Mall, Stanford, CA 94305',
      field: 'Artificial Intelligence & Machine Learning',
      fieldUrl: 'https://en.wikipedia.org/wiki/Artificial_intelligence',
      keyPapers: [
        { title: 'Neural Architecture Search: A Survey', url: 'https://arxiv.org/abs/1808.05377' },
        { title: 'Efficient Deep Learning Models', url: 'https://arxiv.org/abs/2006.09661' }
      ],
      recentPapers: [
        { title: 'Transformer Optimization Techniques (2024)', url: 'https://arxiv.org/abs/2401.00001' },
        { title: 'Few-Shot Learning in Vision (2024)', url: 'https://arxiv.org/abs/2402.00001' }
      ],
      email: 'schen@stanford.edu',
      location: { lat: 37.4275, lng: -122.1697 }
    },
    {
      id: 'p2',
      type: 'person',
      name: 'Prof. James Wilson',
      university: 'MIT',
      address: '77 Massachusetts Ave, Cambridge, MA 02139',
      field: 'Robotics & Computer Vision',
      fieldUrl: 'https://en.wikipedia.org/wiki/Robotics',
      keyPapers: [
        { title: 'Autonomous Navigation Systems', url: 'https://arxiv.org/abs/1901.00001' },
        { title: 'Vision-Based Object Recognition', url: 'https://arxiv.org/abs/1902.00001' }
      ],
      recentPapers: [
        { title: 'Multi-Agent Robot Coordination (2024)', url: 'https://arxiv.org/abs/2403.00001' },
        { title: 'Real-Time SLAM Improvements (2024)', url: 'https://arxiv.org/abs/2404.00001' }
      ],
      email: 'jwilson@mit.edu',
      location: { lat: 42.3601, lng: -71.0942 }
    },
    {
      id: 'p3',
      type: 'person',
      name: 'Dr. Maria Rodriguez',
      university: 'UC Berkeley',
      address: 'Berkeley, CA 94720',
      field: 'Computational Biology',
      fieldUrl: 'https://en.wikipedia.org/wiki/Computational_biology',
      keyPapers: [
        { title: 'Genomic Data Analysis Methods', url: 'https://arxiv.org/abs/1903.00001' },
        { title: 'Protein Structure Prediction', url: 'https://arxiv.org/abs/1904.00001' }
      ],
      recentPapers: [
        { title: 'AI in Drug Discovery (2024)', url: 'https://arxiv.org/abs/2405.00001' },
        { title: 'Single-Cell RNA Sequencing (2024)', url: 'https://arxiv.org/abs/2406.00001' }
      ],
      email: 'mrodriguez@berkeley.edu',
      location: { lat: 37.8719, lng: -122.2585 }
    }
  ],
  
  getDefaultRestaurants: () => [
    {
      id: 'r1',
      type: 'restaurant',
      name: 'The Garden Bistro',
      menu: ['Farm-to-Table Salads', 'Grilled Salmon', 'Vegetarian Pasta', 'Artisan Pizzas'],
      specialInfo: 'Organic ingredients, outdoor seating, live music on weekends',
      address: '123 University Ave, Palo Alto, CA 94301',
      yelpUrl: 'https://www.yelp.com/search?find_desc=The+Garden+Bistro&find_loc=Palo+Alto%2C+CA',
      location: { lat: 37.4419, lng: -122.1430 }
    },
    {
      id: 'r2',
      type: 'restaurant',
      name: 'Fusion Kitchen',
      menu: ['Korean BBQ Tacos', 'Sushi Burritos', 'Thai Curry Bowl', 'Matcha Tiramisu'],
      specialInfo: 'Asian fusion, vegan options, happy hour 4-6pm',
      address: '456 Main St, Cambridge, MA 02142',
      yelpUrl: 'https://www.yelp.com/search?find_desc=Fusion+Kitchen&find_loc=Cambridge%2C+MA',
      location: { lat: 42.3656, lng: -71.1040 }
    },
    {
      id: 'r3',
      type: 'restaurant',
      name: 'Coastal Seafood House',
      menu: ['Lobster Roll', 'Clam Chowder', 'Fish & Chips', 'Oyster Platter'],
      specialInfo: 'Fresh daily catch, bay views, family-friendly',
      address: '789 Shattuck Ave, Berkeley, CA 94709',
      yelpUrl: 'https://www.yelp.com/search?find_desc=Coastal+Seafood+House&find_loc=Berkeley%2C+CA',
      location: { lat: 37.8753, lng: -122.2687 }
    }
  ]
};

const InteractiveMap = () => {
  const [selectedItem, setSelectedItem] = useState(null);
  const [filter, setFilter] = useState('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [addType, setAddType] = useState('person');
  const [map, setMap] = useState(null);
  const [markers, setMarkers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [leafletLoaded, setLeafletLoaded] = useState(false);
  const mapRef = useRef(null);
  const fileInputRef = useRef(null);

  const [people, setPeople] = useState([]);
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    const loadedPeople = DB.loadPeople();
    const loadedRestaurants = DB.loadRestaurants();
    setPeople(loadedPeople);
    setRestaurants(loadedRestaurants);
  }, []);

  const allItems = [...people, ...restaurants];
  
  const typeFilteredItems = filter === 'all' ? allItems : allItems.filter(item => item.type === filter);
  
  const filteredItems = typeFilteredItems.filter(item => {
    if (!searchQuery.trim()) return true;
    
    const query = searchQuery.toLowerCase();
    const searchableText = [
      item.name,
      item.type === 'person' ? item.university : '',
      item.type === 'person' ? item.field : '',
      item.address,
      item.type === 'restaurant' ? item.menu.join(' ') : ''
    ].join(' ').toLowerCase();
    
    return searchableText.includes(query);
  });

  useEffect(() => {
    if (window.L) {
      setLeafletLoaded(true);
      return;
    }

    if (!document.querySelector('link[href*="leaflet.css"]')) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      link.integrity = 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';
      link.crossOrigin = '';
      document.head.appendChild(link);
    }

    if (!document.querySelector('script[src*="leaflet.js"]')) {
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.integrity = 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';
      script.crossOrigin = '';
      script.async = true;
      script.onload = () => {
        setLeafletLoaded(true);
      };
      script.onerror = () => {
        console.error('Failed to load Leaflet');
      };
      document.body.appendChild(script);
    }
  }, []);

  useEffect(() => {
    if (!leafletLoaded || !mapRef.current || map) return;

    try {
      const mapInstance = window.L.map('map', {
        zoomControl: false
      }).setView([37.7749, -95.4194], 4);

      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
        minZoom: 2
      }).addTo(mapInstance);

      setMap(mapInstance);
    } catch (error) {
      console.error('Error initializing map:', error);
    }

    return () => {
      if (map) {
        map.remove();
      }
    };
  }, [leafletLoaded]);

  useEffect(() => {
    if (!map || !window.L) return;

    markers.forEach(marker => {
      try {
        map.removeLayer(marker);
      } catch (e) {
        console.error('Error removing marker:', e);
      }
    });

    const newMarkers = filteredItems.map(item => {
      try {
        const customIcon = window.L.divIcon({
          className: 'custom-marker',
          html: `<div style="background-color: ${item.type === 'person' ? '#10b981' : '#f97316'}; 
                  width: 30px; height: 30px; border-radius: 50%; 
                  border: 3px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);
                  display: flex; align-items: center; justify-content: center;
                  cursor: pointer;">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                    ${item.type === 'person' 
                      ? '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle>'
                      : '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"></path><path d="M7 2v20"></path><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"></path>'}
                  </svg>
                </div>`,
          iconSize: [30, 30],
          iconAnchor: [15, 15],
        });

        const marker = window.L.marker([item.location.lat, item.location.lng], {
          icon: customIcon,
          title: item.name
        }).addTo(map);

        marker.on('click', () => {
          setSelectedItem(item);
          map.setView([item.location.lat, item.location.lng], map.getZoom());
        });

        return marker;
      } catch (error) {
        console.error('Error creating marker:', error);
        return null;
      }
    }).filter(Boolean);

    setMarkers(newMarkers);

    if (filteredItems.length > 0 && !selectedItem) {
      try {
        const bounds = filteredItems.map(item => [item.location.lat, item.location.lng]);
        map.fitBounds(bounds, { padding: [50, 50] });
      } catch (error) {
        console.error('Error fitting bounds:', error);
      }
    }
  }, [map, filteredItems]);

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
    setSearchQuery('');
    setSelectedItem(null);
  };

  const handleAddNew = (formData) => {
    const newItem = {
      id: `${formData.type[0]}${Date.now()}`,
      type: formData.type,
      ...formData,
      location: { lat: parseFloat(formData.lat), lng: parseFloat(formData.lng) }
    };

    if (formData.type === 'person') {
      DB.addPerson(newItem);
      setPeople(DB.loadPeople());
    } else {
      DB.addRestaurant(newItem);
      setRestaurants(DB.loadRestaurants());
    }

    setShowAddForm(false);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setShowAddForm(true);
  };

  const handleUpdate = (formData) => {
    if (editingItem.type === 'person') {
      DB.updatePerson(editingItem.id, formData);
      setPeople(DB.loadPeople());
    } else {
      DB.updateRestaurant(editingItem.id, formData);
      setRestaurants(DB.loadRestaurants());
    }
    
    setEditingItem(null);
    setShowAddForm(false);
    setSelectedItem(null);
  };

  const handleDelete = (item) => {
    if (window.confirm(`Are you sure you want to delete ${item.name}?`)) {
      if (item.type === 'person') {
        DB.deletePerson(item.id);
        setPeople(DB.loadPeople());
      } else {
        DB.deleteRestaurant(item.id);
        setRestaurants(DB.loadRestaurants());
      }
      setSelectedItem(null);
    }
  };

  const handleExport = () => {
    const data = {
      people: DB.loadPeople(),
      restaurants: DB.loadRestaurants(),
      exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `map-data-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImport = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (data.people && Array.isArray(data.people)) {
          DB.savePeople(data.people);
          setPeople(DB.loadPeople());
        }
        if (data.restaurants && Array.isArray(data.restaurants)) {
          DB.saveRestaurants(data.restaurants);
          setRestaurants(DB.loadRestaurants());
        }
        alert('Data imported successfully!');
      } catch (error) {
        alert('Error importing data. Please check the file format.');
        console.error(error);
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const handleZoomIn = () => {
    if (map) {
      map.zoomIn();
    }
  };

  const handleZoomOut = () => {
    if (map) {
      map.zoomOut();
    }
  };

  const openDirections = (address) => {
    const encodedAddress = encodeURIComponent(address);
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${encodedAddress}`, '_blank');
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <div className="w-80 bg-white shadow-lg overflow-y-auto">
        <div className="p-4 bg-blue-600 text-white">
          <h1 className="text-xl font-bold">Map Directory</h1>
          <p className="text-sm mt-1">People & Restaurants</p>
        </div>
        
        <div className="p-4 border-b space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, location, field..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => handleFilterChange('all')}
              className={`px-3 py-1 rounded text-sm ${filter === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
            >
              All
            </button>
            <button
              onClick={() => handleFilterChange('person')}
              className={`px-3 py-1 rounded text-sm ${filter === 'person' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
            >
              <User className="inline w-4 h-4 mr-1" />
              People
            </button>
            <button
              onClick={() => handleFilterChange('restaurant')}
              className={`px-3 py-1 rounded text-sm ${filter === 'restaurant' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
            >
              <Utensils className="inline w-4 h-4 mr-1" />
              Restaurants
            </button>
          </div>
          
          <div className="space-y-2">
            <div className="flex gap-2">
              <button
                onClick={() => { setEditingItem(null); setAddType('person'); setShowAddForm(true); }}
                className="flex-1 bg-green-600 text-white py-2 rounded hover:bg-green-700 flex items-center justify-center gap-2"
              >
                <User className="w-4 h-4" />
                Add Person
              </button>
              <button
                onClick={() => { setEditingItem(null); setAddType('restaurant'); setShowAddForm(true); }}
                className="flex-1 bg-orange-600 text-white py-2 rounded hover:bg-orange-700 flex items-center justify-center gap-2"
              >
                <Utensils className="w-4 h-4" />
                Add Restaurant
              </button>
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={handleExport}
                className="flex-1 bg-blue-500 text-white py-2 rounded hover:bg-blue-600 flex items-center justify-center gap-2 text-sm"
              >
                <Download className="w-4 h-4" />
                Export
              </button>
              
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 bg-purple-500 text-white py-2 rounded hover:bg-purple-600 flex items-center justify-center gap-2 text-sm"
              >
                <Upload className="w-4 h-4" />
                Import
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                onChange={handleImport}
                className="hidden"
              />
            </div>
          </div>
        </div>

        <div className="px-4 py-2 bg-gray-50 text-sm text-gray-600 border-b">
          {filteredItems.length} {filteredItems.length === 1 ? 'result' : 'results'}
        </div>

        <div className="divide-y">
          {filteredItems.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              <p>No results found</p>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="mt-2 text-blue-600 hover:underline text-sm"
                >
                  Clear search
                </button>
              )}
            </div>
          ) : (
            filteredItems.map(item => (
              <div
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className={`p-4 cursor-pointer hover:bg-blue-50 transition ${selectedItem?.id === item.id ? 'bg-blue-50 border-l-4 border-blue-600' : ''}`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-full ${item.type === 'person' ? 'bg-green-100' : 'bg-orange-100'}`}>
                    {item.type === 'person' ? <User className="w-5 h-5 text-green-600" /> : <Utensils className="w-5 h-5 text-orange-600" />}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">{item.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {item.type === 'person' ? item.university : item.address}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="flex-1 relative">
        <div id="map" ref={mapRef} className="w-full h-full">
          {!leafletLoaded && (
            <div className="flex items-center justify-center h-full bg-gray-200">
              <p className="text-gray-600">Loading map...</p>
            </div>
          )}
        </div>

        {map && (
          <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg z-[1000]">
            <button
              onClick={handleZoomIn}
              className="block p-3 hover:bg-gray-100 border-b"
              title="Zoom In"
            >
              <ZoomIn className="w-5 h-5" />
            </button>
            <button
              onClick={handleZoomOut}
              className="block p-3 hover:bg-gray-100"
              title="Zoom Out"
            >
              <ZoomOut className="w-5 h-5" />
            </button>
          </div>
        )}

        {selectedItem && (
          <div className="absolute top-4 right-4 w-96 bg-white rounded-lg shadow-2xl max-h-[90vh] overflow-y-auto z-[1000]">
            <div className={`p-4 ${selectedItem.type === 'person' ? 'bg-green-600' : 'bg-orange-600'} text-white rounded-t-lg`}>
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  {selectedItem.type === 'person' ? <User className="w-6 h-6" /> : <Utensils className="w-6 h-6" />}
                  <h2 className="text-xl font-bold">{selectedItem.name}</h2>
                </div>
                <button onClick={() => setSelectedItem(null)} className="hover:bg-white/20 p-1 rounded">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-4 space-y-4">
              {selectedItem.type === 'person' ? (
                <>
                  <div>
                    <h3 className="font-semibold text-gray-700 mb-1">University</h3>
                    <p className="text-gray-600">{selectedItem.university}</p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-gray-700 mb-1 flex items-center gap-2">
                      <Briefcase className="w-4 h-4" /> Working Field
                    </h3>
                    <a 
                      href={selectedItem.fieldUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline flex items-center gap-1"
                    >
                      {selectedItem.field}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-700 mb-1 flex items-center gap-2">
                      <BookOpen className="w-4 h-4" /> Key Papers
                    </h3>
                    <ul className="space-y-2">
                      {selectedItem.keyPapers.map((paper, idx) => (
                        <li key={idx}>
                          <a 
                            href={paper.url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline text-sm flex items-center gap-1"
                          >
                            {paper.title}
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-700 mb-1">Recent Papers</h3>
                    <ul className="space-y-2">
                      {selectedItem.recentPapers.map((paper, idx) => (
                        <li key={idx}>
                          <a 
                            href={paper.url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline text-sm flex items-center gap-1"
                          >
                            {paper.title}
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-700 mb-1 flex items-center gap-2">
                      <Mail className="w-4 h-4" /> Email
                    </h3>
                    <a href={`mailto:${selectedItem.email}`} className="text-blue-600 hover:underline">
                      {selectedItem.email}
                    </a>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-700 mb-1 flex items-center gap-2">
                      <MapPin className="w-4 h-4" /> Address
                    </h3>
                    <p className="text-gray-600 text-sm mb-2">{selectedItem.address}</p>
                    <button
                      onClick={() => openDirections(selectedItem.address)}
                      className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 flex items-center gap-1"
                    >
                      Get Directions
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <h3 className="font-semibold text-gray-700 mb-1 flex items-center gap-2">
                      <MapPin className="w-4 h-4" /> Address
                    </h3>
                    <p className="text-gray-600 mb-2">{selectedItem.address}</p>
                    <button
                      onClick={() => openDirections(selectedItem.address)}
                      className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 flex items-center gap-1"
                    >
                      Get Directions
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-700 mb-2">Menu</h3>
                    <div className="grid grid-cols-1 gap-2">
                      {selectedItem.menu.map((item, idx) => (
                        <div key={idx} className="bg-orange-50 p-2 rounded text-sm text-gray-700">
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-700 mb-1">Special Info</h3>
                    <p className="text-gray-600 text-sm">{selectedItem.specialInfo}</p>
                  </div>

                  <div>
                    <a 
                      href={selectedItem.yelpUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 inline-flex items-center gap-2"
                    >
                      View on Yelp
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </>
              )}
              
              <div className="pt-4 border-t flex justify-between gap-2">
                <button
                  onClick={() => handleEdit(selectedItem)}
                  className="flex-1 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center justify-center gap-2"
                >
                  <Edit className="w-4 h-4" />
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(selectedItem)}
                  className="flex-1 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 flex items-center justify-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}

        {showAddForm && (
          <AddFormModal
            onClose={() => { setShowAddForm(false); setEditingItem(null); }}
            onSubmit={editingItem ? handleUpdate : handleAddNew}
            type={editingItem ? editingItem.type : addType}
            setType={setAddType}
            editingItem={editingItem}
          />
        )}
      </div>
    </div>
  );
};

const AddFormModal = ({ onClose, onSubmit, type, setType, editingItem }) => {
  const [formData, setFormData] = useState({
    type: type,
    name: '',
    university: '',
    address: '',
    field: '',
    fieldUrl: '',
    keyPapers: '',
    recentPapers: '',
    email: '',
    menu: '',
    specialInfo: '',
    yelpUrl: '',
    lat: '',
    lng: ''
  });
  
  const [isSearching, setIsSearching] = useState(false);
  const [searchName, setSearchName] = useState('');

  // Populate form when editing
  useEffect(() => {
    if (editingItem) {
      setFormData({
        type: editingItem.type,
        name: editingItem.name || '',
        university: editingItem.university || '',
        address: editingItem.address || '',
        field: editingItem.field || '',
        fieldUrl: editingItem.fieldUrl || '',
        keyPapers: editingItem.keyPapers ? editingItem.keyPapers.map(p => p.title).join('\n') : '',
        recentPapers: editingItem.recentPapers ? editingItem.recentPapers.map(p => p.title).join('\n') : '',
        email: editingItem.email || '',
        menu: editingItem.menu ? editingItem.menu.join('\n') : '',
        specialInfo: editingItem.specialInfo || '',
        yelpUrl: editingItem.yelpUrl || '',
        lat: editingItem.location?.lat || '',
        lng: editingItem.location?.lng || ''
      });
    }
  }, [editingItem]);

  const autoFillFromSearch = async () => {
    if (!searchName.trim()) {
      alert('Please enter a name to search');
      return;
    }

    setIsSearching(true);
    
    try {
      // Open Google search in new window for user to find info
      const searchQuery = type === 'person' 
        ? `${searchName} university email research papers`
        : `${searchName} restaurant address menu`;
      
      window.open(`https://www.google.com/search?q=${encodeURIComponent(searchQuery)}`, '_blank');
      
      // For demonstration, we'll auto-fill with sample data structure
      // In a real app, you'd use an API to fetch this data
      
      if (type === 'person') {
        setFormData({
          ...formData,
          name: searchName,
          university: 'Search Google for university info',
          field: 'Search Google for research field',
          fieldUrl: 'https://en.wikipedia.org',
          keyPapers: 'Paper Title 1\nPaper Title 2',
          recentPapers: 'Recent Paper 1 (2024)\nRecent Paper 2 (2024)',
          email: 'search@example.edu',
          address: 'Search Google for address',
          lat: '37.4275',
          lng: '-122.1697'
        });
      } else {
        setFormData({
          ...formData,
          name: searchName,
          address: 'Search Google for address',
          menu: 'Menu Item 1\nMenu Item 2\nMenu Item 3',
          specialInfo: 'Search Google for special info and reviews',
          yelpUrl: `https://www.yelp.com/search?find_desc=${encodeURIComponent(searchName)}`,
          lat: '37.4275',
          lng: '-122.1697'
        });
      }
      
      alert('A Google search has opened in a new tab. Please find the information and fill in the form manually. You can copy-paste the details from the search results.');
      
    } catch (error) {
      console.error('Search error:', error);
      alert('Error during search. Please fill in manually.');
    } finally {
      setIsSearching(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const processedData = { ...formData };
    
    if (type === 'person') {
      processedData.keyPapers = formData.keyPapers.split('\n').filter(p => p.trim()).map(p => ({
        title: p.trim(),
        url: 'https://arxiv.org'
      }));
      processedData.recentPapers = formData.recentPapers.split('\n').filter(p => p.trim()).map(p => ({
        title: p.trim(),
        url: 'https://arxiv.org'
      }));
    } else {
      processedData.menu = formData.menu.split('\n').filter(m => m.trim());
    }
    
    onSubmit(processedData);
  };

  return (
    <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-4 z-[2000]">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-4 bg-blue-600 text-white rounded-t-lg flex justify-between items-center">
          <h2 className="text-xl font-bold">
            {editingItem ? 'Edit' : 'Add New'} {type === 'person' ? 'Person' : 'Restaurant'}
          </h2>
          <button onClick={onClose} className="hover:bg-white/20 p-1 rounded">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {!editingItem && (
            <>
              <div>
                <label className="block text-sm font-medium mb-1">Type</label>
                <select
                  value={type}
                  onChange={(e) => { setType(e.target.value); setFormData({ ...formData, type: e.target.value }); }}
                  className="w-full border rounded px-3 py-2"
                >
                  <option value="person">Person</option>
                  <option value="restaurant">Restaurant</option>
                </select>
              </div>

              {/* Auto-fill search */}
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <h3 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
                  <Search className="w-4 h-4" />
                  Quick Search & Fill
                </h3>
                <p className="text-sm text-blue-700 mb-3">
                  Enter a name to search Google and help auto-fill the form
                </p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={searchName}
                    onChange={(e) => setSearchName(e.target.value)}
                    placeholder={type === 'person' ? 'e.g., Dr. Jane Smith' : 'e.g., Blue Bottle Coffee'}
                    className="flex-1 border rounded px-3 py-2"
                  />
                  <button
                    type="button"
                    onClick={autoFillFromSearch}
                    disabled={isSearching}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center gap-2 disabled:bg-gray-400"
                  >
                    {isSearching ? (
                      <>
                        <Loader className="w-4 h-4 animate-spin" />
                        Searching...
                      </>
                    ) : (
                      <>
                        <Search className="w-4 h-4" />
                        Search
                      </>
                    )}
                  </button>
                </div>
              </div>
            </>
          )}

          <div>
            <label className="block text-sm font-medium mb-1">Name *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full border rounded px-3 py-2"
            />
          </div>

          {type === 'person' ? (
            <>
              <div>
                <label className="block text-sm font-medium mb-1">University</label>
                <input
                  type="text"
                  value={formData.university}
                  onChange={(e) => setFormData({ ...formData, university: e.target.value })}
                  className="w-full border rounded px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Working Field</label>
                <input
                  type="text"
                  value={formData.field}
                  onChange={(e) => setFormData({ ...formData, field: e.target.value })}
                  className="w-full border rounded px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Field URL</label>
                <input
                  type="url"
                  value={formData.fieldUrl}
                  onChange={(e) => setFormData({ ...formData, fieldUrl: e.target.value })}
                  className="w-full border rounded px-3 py-2"
                  placeholder="https://..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Key Papers (one per line)</label>
                <textarea
                  value={formData.keyPapers}
                  onChange={(e) => setFormData({ ...formData, keyPapers: e.target.value })}
                  className="w-full border rounded px-3 py-2"
                  rows="3"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Recent Papers (one per line)</label>
                <textarea
                  value={formData.recentPapers}
                  onChange={(e) => setFormData({ ...formData, recentPapers: e.target.value })}
                  className="w-full border rounded px-3 py-2"
                  rows="3"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full border rounded px-3 py-2"
                />
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="block text-sm font-medium mb-1">Menu Items (one per line)</label>
                <textarea
                  value={formData.menu}
                  onChange={(e) => setFormData({ ...formData, menu: e.target.value })}
                  className="w-full border rounded px-3 py-2"
                  rows="4"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Special Info</label>
                <textarea
                  value={formData.specialInfo}
                  onChange={(e) => setFormData({ ...formData, specialInfo: e.target.value })}
                  className="w-full border rounded px-3 py-2"
                  rows="2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Yelp URL</label>
                <input
                  type="url"
                  value={formData.yelpUrl}
                  onChange={(e) => setFormData({ ...formData, yelpUrl: e.target.value })}
                  className="w-full border rounded px-3 py-2"
                  placeholder="https://www.yelp.com/..."
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-sm font-medium mb-1">Address *</label>
            <input
              type="text"
              required
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full border rounded px-3 py-2"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Latitude *</label>
              <input
                type="number"
                step="any"
                required
                value={formData.lat}
                onChange={(e) => setFormData({ ...formData, lat: e.target.value })}
                className="w-full border rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Longitude *</label>
              <input
                type="number"
                step="any"
                required
                value={formData.lng}
                onChange={(e) => setFormData({ ...formData, lng: e.target.value })}
                className="w-full border rounded px-3 py-2"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
            >
              {editingItem ? 'Update' : 'Add'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-300 text-gray-700 py-2 rounded hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InteractiveMap;
                