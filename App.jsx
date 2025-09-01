import React, { useState, useEffect } from 'react';
import { User, Plus, Edit, Trash2, MapPin, Clock, Tag, LogOut, Building, Users, Search } from 'lucide-react';

const KampanjApp = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userType, setUserType] = useState('customer'); // 'customer' or 'business'
  const [currentView, setCurrentView] = useState('login');
  const [campaigns, setCampaigns] = useState([
    {
      id: 1,
      title: "30% rabatt på tandblekning",
      description: "Professionell tandblekning med senaste tekniken",
      originalPrice: 2500,
      discountedPrice: 1750,
      company: "Stockholm Tandvård",
      category: "Tandvård",
      location: "Stockholm City",
      validUntil: "2025-10-01",
      businessId: 1
    },
    {
      id: 2,
      title: "Avslappnande massage 60min",
      description: "Klassisk svensk massage för total avkoppling",
      originalPrice: 800,
      discountedPrice: 500,
      company: "Zen Massage",
      category: "Massage",
      location: "Södermalm",
      validUntil: "2025-09-30",
      businessId: 2
    }
  ]);

  const [users] = useState([
    { id: 1, email: 'kund@test.se', password: 'kund123', type: 'customer', name: 'Anna Andersson' },
    { id: 2, email: 'foretag@test.se', password: 'foretag123', type: 'business', name: 'Stockholm Tandvård', businessId: 1 },
    { id: 3, email: 'zen@test.se', password: 'zen123', type: 'business', name: 'Zen Massage', businessId: 2 }
  ]);

  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [newCampaign, setNewCampaign] = useState({
    title: '',
    description: '',
    originalPrice: '',
    discountedPrice: '',
    category: '',
    location: '',
    validUntil: ''
  });

  const categories = ['Tandvård', 'Massage', 'Fysioterapi', 'Naprapat', 'Skönhet', 'Frisör'];

  const handleLogin = () => {
    const user = users.find(u => u.email === loginData.email && u.password === loginData.password && u.type === userType);
    if (user) {
      setCurrentUser(user);
      setCurrentView(user.type === 'business' ? 'business-dashboard' : 'campaigns');
      setLoginData({ email: '', password: '' });
    } else {
      alert('Felaktiga inloggningsuppgifter');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('login');
    setUserType('customer');
  };

  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesSearch = campaign.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         campaign.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         campaign.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || campaign.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCreateCampaign = () => {
    if (!newCampaign.title || !newCampaign.originalPrice || !newCampaign.discountedPrice) {
      alert('Vänligen fyll i alla obligatoriska fält');
      return;
    }

    const campaign = {
      id: campaigns.length + 1,
      ...newCampaign,
      originalPrice: Number(newCampaign.originalPrice),
      discountedPrice: Number(newCampaign.discountedPrice),
      company: currentUser.name,
      businessId: currentUser.businessId
    };

    setCampaigns([...campaigns, campaign]);
    setNewCampaign({
      title: '',
      description: '',
      originalPrice: '',
      discountedPrice: '',
      category: '',
      location: '',
      validUntil: ''
    });
    alert('Kampanj skapad!');
  };

  const handleDeleteCampaign = (campaignId) => {
    if (window.confirm('Är du säker på att du vill ta bort denna kampanj?')) {
      setCampaigns(campaigns.filter(c => c.id !== campaignId));
    }
  };

  const calculateDiscount = (original, discounted) => {
    return Math.round(((original - discounted) / original) * 100);
  };

  // Login View
  if (currentView === 'login') {
    return (
      <div className="min-h-screen" style={{ backgroundColor: '#F9F9F6' }}>
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-8">
            <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
              Kampanj<span style={{ color: '#FF6F61' }}>App</span>
            </h1>
            
            <div className="flex mb-6 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setUserType('customer')}
                className={`flex-1 py-2 px-4 rounded-md transition-all ${
                  userType === 'customer' 
                    ? 'bg-white shadow-sm text-gray-800' 
                    : 'text-gray-600'
                }`}
              >
                <Users className="inline w-4 h-4 mr-2" />
                Kund
              </button>
              <button
                onClick={() => setUserType('business')}
                className={`flex-1 py-2 px-4 rounded-md transition-all ${
                  userType === 'business' 
                    ? 'bg-white shadow-sm text-gray-800' 
                    : 'text-gray-600'
                }`}
              >
                <Building className="inline w-4 h-4 mr-2" />
                Företag
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">E-post</label>
                <input
                  type="email"
                  value={loginData.email}
                  onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2"
                  style={{ '--tw-ring-color': '#FF6F61' }}
                  placeholder="din@email.se"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Lösenord</label>
                <input
                  type="password"
                  value={loginData.password}
                  onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2"
                  style={{ '--tw-ring-color': '#FF6F61' }}
                  placeholder="••••••••"
                />
              </div>
              <button
                onClick={handleLogin}
                className="w-full py-3 px-4 rounded-md text-white font-medium transition-colors"
                style={{ backgroundColor: '#FF6F61' }}
              >
                Logga in
              </button>
            </div>

            <div className="mt-6 p-4 bg-gray-50 rounded-md text-sm">
              <p className="font-medium mb-2">Testinloggningar:</p>
              <p><strong>Kund:</strong> kund@test.se / kund123</p>
              <p><strong>Företag:</strong> foretag@test.se / foretag123</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Customer Campaign View
  if (currentView === 'campaigns') {
    return (
      <div className="min-h-screen" style={{ backgroundColor: '#F9F9F6' }}>
        {/* Header */}
        <header className="bg-white shadow-sm">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-800">
              Kampanj<span style={{ color: '#FF6F61' }}>App</span>
            </h1>
            <div className="flex items-center space-x-4">
              <span className="text-gray-600">Hej, {currentUser.name}!</span>
              <button
                onClick={handleLogout}
                className="flex items-center px-3 py-2 rounded-md text-gray-600 hover:bg-gray-100"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logga ut
              </button>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8">
          {/* Search and Filters */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Sök kampanjer, företag..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2"
                  style={{ '--tw-ring-color': '#FF6F61' }}
                />
              </div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2"
                style={{ '--tw-ring-color': '#FF6F61' }}
              >
                <option value="all">Alla kategorier</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Campaigns Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCampaigns.map(campaign => (
              <div key={campaign.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-lg font-semibold text-gray-800">{campaign.title}</h3>
                    <span 
                      className="px-2 py-1 text-xs font-medium text-white rounded-full"
                      style={{ backgroundColor: '#FF6F61' }}
                    >
                      -{calculateDiscount(campaign.originalPrice, campaign.discountedPrice)}%
                    </span>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4">{campaign.description}</p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <Building className="w-4 h-4 mr-2" />
                      {campaign.company}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="w-4 h-4 mr-2" />
                      {campaign.location}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Tag className="w-4 h-4 mr-2" />
                      {campaign.category}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Clock className="w-4 h-4 mr-2" />
                      Gäller till {campaign.validUntil}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-lg font-bold" style={{ color: '#FF6F61' }}>
                        {campaign.discountedPrice} kr
                      </span>
                      <span className="text-sm text-gray-500 line-through ml-2">
                        {campaign.originalPrice} kr
                      </span>
                    </div>
                    <button
                      className="px-4 py-2 rounded-md text-white font-medium transition-colors"
                      style={{ backgroundColor: '#FF6F61' }}
                      onClick={() => alert('Bokning kommer snart!')}
                    >
                      Boka nu
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredCampaigns.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">Inga kampanjer matchade din sökning.</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Business Dashboard
  if (currentView === 'business-dashboard') {
    const userCampaigns = campaigns.filter(c => c.businessId === currentUser.businessId);

    return (
      <div className="min-h-screen" style={{ backgroundColor: '#F9F9F6' }}>
        {/* Header */}
        <header className="bg-white shadow-sm">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-800">
              Företagsportal - <span style={{ color: '#FF6F61' }}>KampanjApp</span>
            </h1>
            <div className="flex items-center space-x-4">
              <span className="text-gray-600">Hej, {currentUser.name}!</span>
              <button
                onClick={handleLogout}
                className="flex items-center px-3 py-2 rounded-md text-gray-600 hover:bg-gray-100"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logga ut
              </button>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8">
          {/* Create Campaign Form */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Skapa ny kampanj</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Titel*</label>
                <input
                  type="text"
                  value={newCampaign.title}
                  onChange={(e) => setNewCampaign({...newCampaign, title: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2"
                  style={{ '--tw-ring-color': '#FF6F61' }}
                  placeholder="T.ex. 30% rabatt på massage"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Kategori</label>
                <select
                  value={newCampaign.category}
                  onChange={(e) => setNewCampaign({...newCampaign, category: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2"
                  style={{ '--tw-ring-color': '#FF6F61' }}
                >
                  <option value="">Välj kategori</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Ordinarie pris*</label>
                <input
                  type="number"
                  value={newCampaign.originalPrice}
                  onChange={(e) => setNewCampaign({...newCampaign, originalPrice: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2"
                  style={{ '--tw-ring-color': '#FF6F61' }}
                  placeholder="kr"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Kampanjpris*</label>
                <input
                  type="number"
                  value={newCampaign.discountedPrice}
                  onChange={(e) => setNewCampaign({...newCampaign, discountedPrice: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2"
                  style={{ '--tw-ring-color': '#FF6F61' }}
                  placeholder="kr"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Plats</label>
                <input
                  type="text"
                  value={newCampaign.location}
                  onChange={(e) => setNewCampaign({...newCampaign, location: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2"
                  style={{ '--tw-ring-color': '#FF6F61' }}
                  placeholder="T.ex. Stockholm City"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Gäller till</label>
                <input
                  type="date"
                  value={newCampaign.validUntil}
                  onChange={(e) => setNewCampaign({...newCampaign, validUntil: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2"
                  style={{ '--tw-ring-color': '#FF6F61' }}
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Beskrivning</label>
                <textarea
                  value={newCampaign.description}
                  onChange={(e) => setNewCampaign({...newCampaign, description: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2"
                  style={{ '--tw-ring-color': '#FF6F61' }}
                  rows={3}
                  placeholder="Beskriv din kampanj..."
                />
              </div>
            </div>
            <div className="mt-6">
              <button
                onClick={handleCreateCampaign}
                className="flex items-center px-6 py-3 rounded-md text-white font-medium transition-colors"
                style={{ backgroundColor: '#FF6F61' }}
              >
                <Plus className="w-4 h-4 mr-2" />
                Skapa kampanj
              </button>
            </div>
          </div>

          {/* User's Campaigns */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Mina kampanjer ({userCampaigns.length})</h2>
            {userCampaigns.length === 0 ? (
              <p className="text-gray-500 text-center py-8">Du har inga kampanjer ännu. Skapa din första kampanj ovan!</p>
            ) : (
              <div className="space-y-4">
                {userCampaigns.map(campaign => (
                  <div key={campaign.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg text-gray-800">{campaign.title}</h3>
                        <p className="text-gray-600 text-sm mt-1">{campaign.description}</p>
                        <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                          <span className="flex items-center">
                            <Tag className="w-4 h-4 mr-1" />
                            {campaign.category}
                          </span>
                          <span className="flex items-center">
                            <MapPin className="w-4 h-4 mr-1" />
                            {campaign.location}
                          </span>
                          <span className="flex items-center">
                            <Clock className="w-4 h-4 mr-1" />
                            {campaign.validUntil}
                          </span>
                        </div>
                        <div className="mt-2">
                          <span className="text-lg font-bold" style={{ color: '#FF6F61' }}>
                            {campaign.discountedPrice} kr
                          </span>
                          <span className="text-sm text-gray-500 line-through ml-2">
                            {campaign.originalPrice} kr
                          </span>
                          <span 
                            className="ml-2 px-2 py-1 text-xs font-medium text-white rounded-full"
                            style={{ backgroundColor: '#BFA2DB' }}
                          >
                            -{calculateDiscount(campaign.originalPrice, campaign.discountedPrice)}% rabatt
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 ml-4">
                        <button
                          onClick={() => alert('Redigering kommer snart!')}
                          className="p-2 text-gray-600 hover:bg-gray-100 rounded-md"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteCampaign(campaign.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-md"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default KampanjApp; 