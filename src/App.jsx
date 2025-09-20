import React, { useState, useMemo, useEffect, useRef } from 'react';
import { VerticalGalleryView } from './components/VerticalGalleryView';
import { ArtistProfile } from './components/ArtistProfile';
import { ShoppingCart } from './components/ShoppingCart';
import { SellerRegistration } from './components/SellerRegistration';
import { artworks, artists, categories } from './data/artworks';
import { RecommendationEngine } from './utils/recommendationEngine';

// --- Helper Components for SVGs ---
const LogoIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-900">
        <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
        <path d="M2 17l10 5 10-5"></path>
        <path d="M2 12l10 5 10-5"></path>
    </svg>
);

const MenuIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="4" x2="20" y1="12" y2="12" />
        <line x1="4" x2="20" y1="6" y2="6" />
        <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
);

const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m18 6-12 12" />
        <path d="m6 6 12 12" />
    </svg>
);

const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
    </svg>
);

const ShoppingCartIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="8" cy="21" r="1" />
        <circle cx="19" cy="21" r="1" />
        <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57L20.42 9H5.12" />
    </svg>
);

const StarIcon = ({ filled = false }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-400">
        <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
    </svg>
);

const HeartIcon = ({ filled = false }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.51 4.04 3 5.5l7 7Z" />
    </svg>
);

const ShareIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
        <polyline points="16,6 12,2 8,6" />
        <line x1="12" x2="12" y1="2" y2="15" />
    </svg>
);

const PlayIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="5,3 19,12 5,21" />
    </svg>
);

const GridIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="7" height="7" x="3" y="3" rx="1" />
        <rect width="7" height="7" x="14" y="3" rx="1" />
        <rect width="7" height="7" x="14" y="14" rx="1" />
        <rect width="7" height="7" x="3" y="14" rx="1" />
    </svg>
);

const SparklesIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-500">
        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
        <path d="M5 3v4" />
        <path d="M19 17v4" />
        <path d="M3 5h4" />
        <path d="M17 19h4" />
    </svg>
);

const UserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
    </svg>
);

// --- Main App Component ---
export default function App() {
    // State management
    const [showVerticalGallery, setShowVerticalGallery] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeFilter, setActiveFilter] = useState('all');
    const [selectedArtwork, setSelectedArtwork] = useState(null);
    const [selectedArtist, setSelectedArtist] = useState(null);
    const [showCart, setShowCart] = useState(false);
    const [showSellerRegistration, setShowSellerRegistration] = useState(false);
    const [cartItems, setCartItems] = useState([]);
    const [wishlistItems, setWishlistItems] = useState(new Set());
    const [searchTerm, setSearchTerm] = useState('');
    const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'feed'
    const [userInsights, setUserInsights] = useState({});
    const [recommendations, setRecommendations] = useState([]);
    const [isPersonalized, setIsPersonalized] = useState(false);
    
    // Seller registration form data
    const [sellerData, setSellerData] = useState({
        name: '',
        email: '',
        phone: '',
        age: '',
        location: '',
        experience: '',
        specialization: 'painting',
        description: '',
        portfolio: '',
        socialMedia: ''
    });

    // Recommendation engine
    const recommendationEngine = useRef(new RecommendationEngine());

    // Initialize user insights on component mount
    useEffect(() => {
        const insights = recommendationEngine.current.getUserInsights();
        setUserInsights(insights);
        
        if (insights.hasPreferences) {
            const recs = recommendationEngine.current.getRecommendations(artworks);
            setRecommendations(recs);
            setIsPersonalized(true);
        }
    }, []);

    // Filter and search artworks
    const filteredArtworks = useMemo(() => {
        let filtered = artworks;

        // Apply category filter
        if (activeFilter !== 'all') {
            filtered = filtered.filter(artwork => artwork.category === activeFilter);
        }

        // Apply search filter
        if (searchTerm.trim()) {
            const searchLower = searchTerm.toLowerCase();
            filtered = filtered.filter(artwork =>
                artwork.title.toLowerCase().includes(searchLower) ||
                artwork.artist.toLowerCase().includes(searchLower) ||
                artwork.description.toLowerCase().includes(searchLower) ||
                artwork.tags?.some(tag => tag.toLowerCase().includes(searchLower))
            );
            
            // Track search
            recommendationEngine.current.trackInteraction(
                { id: 'search', artist: '', category: '' },
                'search',
                { query: searchTerm, results: filtered.length }
            );
        }

        return filtered;
    }, [activeFilter, searchTerm]);

    // Get personalized feed
    const personalizedFeed = useMemo(() => {
        if (userInsights.hasPreferences) {
            return recommendationEngine.current.getRecommendations(artworks, null, 12);
        }
        // Shuffle artworks for new users
        return [...artworks].sort(() => Math.random() - 0.5);
    }, [userInsights]);

    // Event handlers
    const handleArtworkClick = (artwork, index = 0) => {
        setSelectedArtwork(artwork);
        setShowVerticalGallery(true);
        
        // Track interaction
        recommendationEngine.current.trackInteraction(artwork, 'view_details');
        updateInsights();
    };

    const handleArtistClick = (artistName) => {
        const artist = artists[artistName];
        if (artist) {
            setSelectedArtist(artist);
        }
    };

    const handleAddToCart = (artwork) => {
        const existingItem = cartItems.find(item => item.id === artwork.id);
        
        if (existingItem) {
            setCartItems(cartItems.map(item =>
                item.id === artwork.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            ));
        } else {
            setCartItems([...cartItems, { ...artwork, quantity: 1 }]);
        }

        // Track interaction
        recommendationEngine.current.trackInteraction(artwork, 'add_to_cart');
        updateInsights();
    };

    const handleAddToWishlist = (artwork) => {
        const newWishlist = new Set(wishlistItems);
        if (wishlistItems.has(artwork.id)) {
            newWishlist.delete(artwork.id);
        } else {
            newWishlist.add(artwork.id);
            recommendationEngine.current.trackInteraction(artwork, 'add_to_wishlist');
        }
        setWishlistItems(newWishlist);
        updateInsights();
    };

    const handleShare = (artwork) => {
        recommendationEngine.current.trackInteraction(artwork, 'share');
        updateInsights();
    };

    const handleTrackView = (artwork, timeSpent) => {
        recommendationEngine.current.trackView(artwork, timeSpent);
        updateInsights();
    };

    const updateInsights = () => {
        const insights = recommendationEngine.current.getUserInsights();
        setUserInsights(insights);
        
        if (insights.hasPreferences) {
            const recs = recommendationEngine.current.getRecommendations(artworks);
            setRecommendations(recs);
            setIsPersonalized(true);
        }
    };

    const handleRemoveFromCart = (artworkId) => {
        setCartItems(cartItems.filter(item => item.id !== artworkId));
    };

    const handleUpdateCartQuantity = (artworkId, quantity) => {
        setCartItems(cartItems.map(item =>
            item.id === artworkId ? { ...item, quantity } : item
        ));
    };

    const handleCheckout = () => {
        // Simulate checkout process
        cartItems.forEach(item => {
            recommendationEngine.current.trackInteraction(item, 'purchase');
        });
        alert('Checkout functionality would be implemented here!');
        setCartItems([]);
        setShowCart(false);
        updateInsights();
    };

    const handleSellerSubmit = (data) => {
        console.log('Seller registration:', data);
        alert('Thank you for your application! We will review and get back to you within 2-3 business days.');
        setShowSellerRegistration(false);
        setSellerData({
            name: '',
            email: '',
            phone: '',
            age: '',
            location: '',
            experience: '',
            specialization: 'painting',
            description: '',
            portfolio: '',
            socialMedia: ''
        });
    };

    const openVerticalFeed = () => {
        setViewMode('feed');
        setShowVerticalGallery(true);
    };

    const renderStars = (rating) => {
        return Array.from({ length: 5 }, (_, i) => (
            <StarIcon key={i} filled={i < Math.floor(rating)} />
        ));
    };

    const renderArtworkCard = (artwork, index) => (
        <div
            key={artwork.id}
            className="gallery-card bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer group"
            onClick={() => handleArtworkClick(artwork, index)}
        >
            <div className="relative aspect-w-4 aspect-h-3 overflow-hidden">
                <img
                    src={artwork.imageUrl}
                    alt={artwork.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="artwork-overlay absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                            <PlayIcon />
                        </div>
                    </div>
                </div>
                
                {/* Wishlist button */}
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        handleAddToWishlist(artwork);
                    }}
                    className={`absolute top-3 right-3 p-2 rounded-full transition-colors ${
                        wishlistItems.has(artwork.id)
                            ? 'bg-red-500 text-white'
                            : 'bg-white/80 text-gray-700 hover:bg-white'
                    }`}
                >
                    <HeartIcon filled={wishlistItems.has(artwork.id)} />
                </button>

                {artwork.featured && (
                    <div className="absolute top-3 left-3 bg-amber-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                        Featured
                    </div>
                )}
            </div>
            
            <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-semibold text-gray-900 font-display">{artwork.title}</h3>
                    <div className="flex items-center space-x-1">
                        {renderStars(artwork.rating)}
                    </div>
                </div>
                
                <p 
                    className="text-amber-600 font-medium mb-2 cursor-pointer hover:text-amber-700"
                    onClick={(e) => {
                        e.stopPropagation();
                        handleArtistClick(artwork.artist);
                    }}
                >
                    by {artwork.artist}
                </p>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{artwork.description}</p>
                
                <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-gray-900">₹{artwork.price}</span>
                    <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm capitalize">
                        {artwork.category}
                    </span>
                </div>
                
                <div className="flex space-x-2">
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            handleAddToCart(artwork);
                        }}
                        className="flex-1 bg-amber-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-amber-700 transition-colors"
                    >
                        Add to Cart
                    </button>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            handleShare(artwork);
                        }}
                        className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                        <ShareIcon />
                    </button>
                </div>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50 indian-pattern">
            {/* Header */}
            <header className="glass-effect sticky top-0 z-40 border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <div className="flex items-center space-x-3">
                            <LogoIcon />
                            <h1 className="text-2xl font-bold text-amber-900 font-display">Artisan's Haven</h1>
                        </div>

                        {/* Search Bar */}
                        <div className="hidden md:flex flex-1 max-w-md mx-8">
                            <div className="relative w-full">
                                <SearchIcon />
                                <input
                                    type="text"
                                    placeholder="Search artworks, artists, or categories..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                                />
                            </div>
                        </div>

                        {/* Navigation */}
                        <div className="flex items-center space-x-4">
                            {/* View Mode Toggle */}
                            <div className="hidden md:flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
                                <button
                                    onClick={() => setViewMode('grid')}
                                    className={`p-2 rounded-md transition-colors ${
                                        viewMode === 'grid'
                                            ? 'bg-white text-amber-600 shadow-sm'
                                            : 'text-gray-600 hover:text-amber-600'
                                    }`}
                                    title="Grid View"
                                >
                                    <GridIcon />
                                </button>
                                <button
                                    onClick={openVerticalFeed}
                                    className={`p-2 rounded-md transition-colors ${
                                        viewMode === 'feed'
                                            ? 'bg-white text-amber-600 shadow-sm'
                                            : 'text-gray-600 hover:text-amber-600'
                                    }`}
                                    title="Vertical Feed"
                                >
                                    <PlayIcon />
                                </button>
                            </div>

                            {/* Cart */}
                            <button
                                onClick={() => setShowCart(true)}
                                className="relative p-2 text-gray-700 hover:text-amber-600 transition-colors"
                            >
                                <ShoppingCartIcon />
                                {cartItems.length > 0 && (
                                    <span className="absolute -top-1 -right-1 bg-amber-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                                        {cartItems.length}
                                    </span>
                                )}
                            </button>

                            {/* Seller Registration */}
                            <button
                                onClick={() => setShowSellerRegistration(true)}
                                className="hidden md:flex items-center space-x-2 bg-amber-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-amber-700 transition-colors"
                            >
                                <UserIcon />
                                <span>Become a Seller</span>
                            </button>

                            {/* Mobile Menu */}
                            <button
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                className="md:hidden p-2 text-gray-700 hover:text-amber-600 transition-colors"
                            >
                                {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden border-t border-gray-200 bg-white">
                        <div className="px-4 py-4 space-y-4">
                            <div className="relative">
                                <SearchIcon />
                                <input
                                    type="text"
                                    placeholder="Search artworks..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                                />
                            </div>
                            <button
                                onClick={openVerticalFeed}
                                className="w-full flex items-center justify-center space-x-2 bg-amber-100 text-amber-700 py-2 rounded-lg font-medium"
                            >
                                <PlayIcon />
                                <span>Vertical Feed</span>
                            </button>
                            <button
                                onClick={() => setShowSellerRegistration(true)}
                                className="w-full bg-amber-600 text-white py-2 rounded-lg font-medium"
                            >
                                Become a Seller
                            </button>
                        </div>
                    </div>
                )}
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Hero Section */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-display">
                        Discover Authentic Indian Art
                    </h2>
                    <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                        Explore a curated collection of traditional and contemporary artworks from talented Indian artisans. 
                        From paintings to pottery, sculptures to textiles - find your perfect piece.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                        <button
                            onClick={openVerticalFeed}
                            className="flex items-center space-x-2 bg-amber-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-amber-700 transition-colors"
                        >
                            <PlayIcon />
                            <span>Experience Vertical Feed</span>
                        </button>
                        
                        {userInsights.hasPreferences && (
                            <button
                                onClick={() => {
                                    setActiveFilter('all');
                                    setSearchTerm('');
                                }}
                                className="flex items-center space-x-2 bg-white text-amber-600 border border-amber-600 px-8 py-3 rounded-full font-semibold hover:bg-amber-50 transition-colors"
                            >
                                <SparklesIcon />
                                <span>View Recommendations</span>
                            </button>
                        )}
                    </div>
                </div>

                {/* User Insights Banner */}
                {userInsights.hasPreferences && (
                    <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-6 mb-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <SparklesIcon />
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-900">Personalized for You</h3>
                                    <p className="text-gray-600">
                                        Based on your preferences: {userInsights.favoriteCategory && `${userInsights.favoriteCategory} art`}
                                        {userInsights.favoriteArtist && ` by ${userInsights.favoriteArtist}`}
                                    </p>
                                </div>
                            </div>
                            <div className="text-sm text-gray-500">
                                {userInsights.totalViews} artworks viewed • {Math.round(userInsights.avgTimePerArtwork)}s avg time
                            </div>
                        </div>
                    </div>
                )}

                {/* Category Filters */}
                <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
                    {categories.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => setActiveFilter(category.id)}
                            className={`px-6 py-3 rounded-full font-medium transition-colors ${
                                activeFilter === category.id
                                    ? 'bg-amber-600 text-white'
                                    : 'bg-white text-gray-700 hover:bg-amber-50 hover:text-amber-600 border border-gray-200'
                            }`}
                        >
                            {category.name} ({category.count})
                        </button>
                    ))}
                </div>

                {/* Recommendations Section */}
                {isPersonalized && recommendations.length > 0 && activeFilter === 'all' && !searchTerm && (
                    <div className="mb-12">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center space-x-3">
                                <SparklesIcon />
                                <h3 className="text-2xl font-bold text-gray-900 font-display">Recommended for You</h3>
                            </div>
                            <button
                                onClick={openVerticalFeed}
                                className="text-amber-600 hover:text-amber-700 font-medium"
                            >
                                View All →
                            </button>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {recommendations.slice(0, 6).map((artwork, index) => renderArtworkCard(artwork, index))}
                        </div>
                    </div>
                )}

                {/* Artworks Grid */}
                <div className="mb-8">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-2xl font-bold text-gray-900 font-display">
                            {searchTerm ? `Search Results (${filteredArtworks.length})` : 
                             activeFilter === 'all' ? 'All Artworks' : 
                             `${categories.find(c => c.id === activeFilter)?.name || ''}`}
                        </h3>
                        
                        <div className="text-sm text-gray-500">
                            {filteredArtworks.length} artworks found
                        </div>
                    </div>
                    
                    {filteredArtworks.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="text-gray-400 mb-4">
                                <SearchIcon />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">No artworks found</h3>
                            <p className="text-gray-600 mb-4">
                                Try adjusting your search terms or browse different categories.
                            </p>
                            <button
                                onClick={() => {
                                    setSearchTerm('');
                                    setActiveFilter('all');
                                }}
                                className="bg-amber-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-amber-700 transition-colors"
                            >
                                View All Artworks
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                            {filteredArtworks.map((artwork, index) => renderArtworkCard(artwork, index))}
                        </div>
                    )}
                </div>
            </main>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div>
                            <div className="flex items-center space-x-3 mb-4">
                                <LogoIcon />
                                <h3 className="text-xl font-bold font-display">Artisan's Haven</h3>
                            </div>
                            <p className="text-gray-400">
                                Connecting art lovers with authentic Indian artisans and their masterpieces.
                            </p>
                        </div>
                        
                        <div>
                            <h4 className="font-semibold mb-4">Categories</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li><a href="#" className="hover:text-white transition-colors">Paintings</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Pottery</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Sculptures</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Textiles</a></li>
                            </ul>
                        </div>
                        
                        <div>
                            <h4 className="font-semibold mb-4">For Artists</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li><a href="#" className="hover:text-white transition-colors">Become a Seller</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Artist Resources</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Commission Guidelines</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Success Stories</a></li>
                            </ul>
                        </div>
                        
                        <div>
                            <h4 className="font-semibold mb-4">Support</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Shipping Info</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                            </ul>
                        </div>
                    </div>
                    
                    <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
                        <p>&copy; 2024 Artisan's Haven. All rights reserved. Made with ❤️ for Indian art.</p>
                    </div>
                </div>
            </footer>

            {/* Modals */}
            {showVerticalGallery && (
                <VerticalGalleryView
                    artworks={viewMode === 'feed' ? personalizedFeed : filteredArtworks}
                    onClose={() => {
                        setShowVerticalGallery(false);
                        setViewMode('grid');
                    }}
                    onAddToCart={handleAddToCart}
                    onAddToWishlist={handleAddToWishlist}
                    onShare={handleShare}
                    onTrackView={handleTrackView}
                    userInsights={userInsights}
                    isPersonalized={viewMode === 'feed' && isPersonalized}
                />
            )}

            {selectedArtist && (
                <ArtistProfile
                    artist={selectedArtist}
                    artworks={artworks}
                    onClose={() => setSelectedArtist(null)}
                    onArtworkClick={handleArtworkClick}
                />
            )}

            {showCart && (
                <ShoppingCart
                    cartItems={cartItems}
                    onClose={() => setShowCart(false)}
                    onRemoveItem={handleRemoveFromCart}
                    onUpdateQuantity={handleUpdateCartQuantity}
                    onCheckout={handleCheckout}
                />
            )}

            {showSellerRegistration && (
                <SellerRegistration
                    onClose={() => setShowSellerRegistration(false)}
                    onSubmit={handleSellerSubmit}
                    sellerData={sellerData}
                    setSellerData={setSellerData}
                />
            )}
        </div>
    );
}