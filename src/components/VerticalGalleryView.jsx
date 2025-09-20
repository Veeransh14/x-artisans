import React, { useState, useRef, useEffect } from 'react';

const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
);

const ChevronUpIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="18 15 12 9 6 15" />
    </svg>
);

const ChevronDownIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="6 9 12 15 18 9" />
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

const StarIcon = ({ filled = false }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-400">
        <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
    </svg>
);

const SparklesIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-400">
        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
        <path d="M5 3v4" />
        <path d="M19 17v4" />
        <path d="M3 5h4" />
        <path d="M17 19h4" />
    </svg>
);

export const VerticalGalleryView = ({ 
    artworks, 
    onClose, 
    onAddToCart, 
    onAddToWishlist,
    onShare,
    onTrackView,
    initialIndex = 0,
    userInsights = {},
    isPersonalized = false
}) => {
    const [currentIndex, setCurrentIndex] = useState(initialIndex);
    const [wishlist, setWishlist] = useState(new Set());
    const [viewStartTime, setViewStartTime] = useState(Date.now());
    const containerRef = useRef(null);
    const scrollTimeoutRef = useRef(null);

    useEffect(() => {
        if (containerRef.current) {
            containerRef.current.focus();
        }
        setViewStartTime(Date.now());
    }, []);

    useEffect(() => {
        // Track view when artwork changes
        if (onTrackView && artworks[currentIndex]) {
            const timeSpent = Date.now() - viewStartTime;
            if (timeSpent > 1000) { // Only track if viewed for more than 1 second
                onTrackView(artworks[currentIndex], timeSpent);
            }
            setViewStartTime(Date.now());
        }
    }, [currentIndex, onTrackView]);

    const currentArtwork = artworks[currentIndex];

    const handleNavigation = (direction) => {
        if (direction === 'next' && currentIndex < artworks.length - 1) {
            setCurrentIndex(currentIndex + 1);
        } else if (direction === 'prev' && currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    };

    const handleKeyDown = (e) => {
        switch (e.key) {
            case 'ArrowUp':
                e.preventDefault();
                handleNavigation('prev');
                break;
            case 'ArrowDown':
                e.preventDefault();
                handleNavigation('next');
                break;
            case 'Escape':
                e.preventDefault();
                // Track final view time before closing
                if (onTrackView && currentArtwork) {
                    const timeSpent = Date.now() - viewStartTime;
                    onTrackView(currentArtwork, timeSpent);
                }
                onClose();
                break;
            case ' ':
                e.preventDefault();
                handleWishlistToggle();
                break;
        }
    };

    const handleWheel = (e) => {
        e.preventDefault();
        
        if (scrollTimeoutRef.current) {
            clearTimeout(scrollTimeoutRef.current);
        }

        scrollTimeoutRef.current = setTimeout(() => {
            const delta = e.deltaY;
            const threshold = 50;

            if (Math.abs(delta) > threshold) {
                if (delta > 0) {
                    handleNavigation('next');
                } else {
                    handleNavigation('prev');
                }
            }
        }, 50);
    };

    const handleWishlistToggle = () => {
        const newWishlist = new Set(wishlist);
        if (wishlist.has(currentArtwork.id)) {
            newWishlist.delete(currentArtwork.id);
        } else {
            newWishlist.add(currentArtwork.id);
            if (onAddToWishlist) {
                onAddToWishlist(currentArtwork);
            }
        }
        setWishlist(newWishlist);
    };

    const handleShare = () => {
        if (onShare) {
            onShare(currentArtwork);
        }
        
        // Native share API if available
        if (navigator.share) {
            navigator.share({
                title: currentArtwork.title,
                text: `Check out "${currentArtwork.title}" by ${currentArtwork.artist} on Artisan's Haven`,
                url: window.location.href
            });
        }
    };

    const renderStars = (rating) => {
        return Array.from({ length: 5 }, (_, i) => (
            <StarIcon key={i} filled={i < Math.floor(rating)} />
        ));
    };

    if (!currentArtwork) return null;

    return (
        <div 
            className="fixed inset-0 z-50 bg-black"
            ref={containerRef}
            onKeyDown={handleKeyDown}
            onWheel={handleWheel}
            tabIndex={0}
        >
            {/* Header */}
            <div className="absolute top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/80 to-transparent">
                <div className="flex items-center justify-between p-4">
                    <button
                        onClick={() => {
                            // Track final view time before closing
                            if (onTrackView && currentArtwork) {
                                const timeSpent = Date.now() - viewStartTime;
                                onTrackView(currentArtwork, timeSpent);
                            }
                            onClose();
                        }}
                        className="flex items-center space-x-2 text-white hover:text-amber-400 transition-colors"
                    >
                        <CloseIcon />
                        <span className="font-medium">Gallery View</span>
                    </button>
                    
                    <div className="flex items-center space-x-4">
                        {isPersonalized && userInsights.hasPreferences && (
                            <div className="flex items-center space-x-2 bg-amber-600/20 text-amber-300 px-3 py-1 rounded-full text-sm backdrop-blur-sm">
                                <SparklesIcon />
                                <span>Personalized for you</span>
                            </div>
                        )}
                        
                        <div className="bg-black/50 rounded-full px-3 py-1 backdrop-blur-sm">
                            <span className="text-white text-sm font-medium">
                                {currentIndex + 1} / {artworks.length}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="h-full flex items-center justify-center">
                {/* Artwork Container */}
                <div className="relative max-w-6xl w-full h-full flex items-center justify-center px-4 py-16">
                    {/* Navigation Arrows */}
                    <div className="absolute right-8 top-1/2 transform -translate-y-1/2 flex flex-col space-y-4 z-20">
                        <button
                            onClick={() => handleNavigation('prev')}
                            className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors backdrop-blur-sm ${
                                currentIndex > 0 
                                    ? 'bg-black/50 text-white hover:bg-black/70' 
                                    : 'bg-black/20 text-white/50 cursor-not-allowed'
                            }`}
                            disabled={currentIndex === 0}
                        >
                            <ChevronUpIcon />
                        </button>
                        <button
                            onClick={() => handleNavigation('next')}
                            className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors backdrop-blur-sm ${
                                currentIndex < artworks.length - 1 
                                    ? 'bg-black/50 text-white hover:bg-black/70' 
                                    : 'bg-black/20 text-white/50 cursor-not-allowed'
                            }`}
                            disabled={currentIndex === artworks.length - 1}
                        >
                            <ChevronDownIcon />
                        </button>
                    </div>

                    {/* Interaction Buttons */}
                    <div className="absolute left-8 top-1/2 transform -translate-y-1/2 flex flex-col space-y-4 z-20">
                        <button
                            onClick={handleWishlistToggle}
                            className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors backdrop-blur-sm ${
                                wishlist.has(currentArtwork.id)
                                    ? 'bg-red-500 text-white'
                                    : 'bg-black/50 text-white hover:bg-black/70'
                            }`}
                            title="Add to Wishlist (Space)"
                        >
                            <HeartIcon filled={wishlist.has(currentArtwork.id)} />
                        </button>
                        
                        <button
                            onClick={handleShare}
                            className="w-12 h-12 rounded-full flex items-center justify-center transition-colors backdrop-blur-sm bg-black/50 text-white hover:bg-black/70"
                            title="Share Artwork"
                        >
                            <ShareIcon />
                        </button>
                    </div>

                    {/* Artwork Image */}
                    <div className="w-full max-w-4xl">
                        <img
                            src={currentArtwork.imageUrl}
                            alt={currentArtwork.title}
                            className="w-full h-[70vh] object-contain rounded-lg"
                        />
                    </div>

                    {/* Artwork Details */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent">
                        <div className="max-w-4xl mx-auto p-8">
                            <div className="flex justify-between items-end">
                                <div className="flex-1 mr-8">
                                    <div className="flex items-center space-x-3 mb-2">
                                        <h2 className="text-3xl font-bold text-white font-display">
                                            {currentArtwork.title}
                                        </h2>
                                        {currentArtwork.featured && (
                                            <span className="bg-amber-600 text-white px-2 py-1 rounded text-xs font-medium">
                                                Featured
                                            </span>
                                        )}
                                    </div>
                                    
                                    <p className="text-white/90 text-lg mb-1">
                                        by {currentArtwork.artist}
                                    </p>
                                    
                                    <div className="flex items-center space-x-3 mb-3">
                                        <div className="flex items-center space-x-1">
                                            {renderStars(currentArtwork.rating)}
                                        </div>
                                        <span className="text-white/70 text-sm">
                                            ({currentArtwork.rating}) • {currentArtwork.reviews?.length || 0} reviews
                                        </span>
                                    </div>
                                    
                                    <p className="text-white/80 text-sm mb-4 line-clamp-2">
                                        {currentArtwork.description}
                                    </p>
                                    
                                    <div className="flex items-center space-x-4 mb-4">
                                        <span className="text-amber-400 text-2xl font-bold">
                                            ₹{currentArtwork.price}
                                        </span>
                                        <span className="bg-white/10 text-white px-3 py-1 rounded-full text-sm backdrop-blur-sm capitalize">
                                            {currentArtwork.category}
                                        </span>
                                        <span className="text-white/60 text-sm">
                                            {currentArtwork.dimensions}
                                        </span>
                                    </div>

                                    {/* Additional Details */}
                                    <div className="flex items-center space-x-6 text-sm text-white/60">
                                        <span>{currentArtwork.technique}</span>
                                        <span>{currentArtwork.yearCreated}</span>
                                        <span>{currentArtwork.materials}</span>
                                    </div>
                                </div>
                                
                                <div className="flex flex-col space-y-3">
                                    <button
                                        onClick={() => onAddToCart(currentArtwork)}
                                        className="bg-amber-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-amber-700 transition-colors whitespace-nowrap"
                                    >
                                        Add to Cart
                                    </button>
                                    <button className="bg-white/10 text-white px-8 py-3 rounded-full font-semibold hover:bg-white/20 transition-colors backdrop-blur-sm whitespace-nowrap">
                                        View Details
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Keyboard Shortcuts Hint */}
            <div className="absolute bottom-4 left-4 text-white/60 text-xs">
                <div>↑↓ Navigate • Space Wishlist • ESC Exit</div>
            </div>
        </div>
    );
};
