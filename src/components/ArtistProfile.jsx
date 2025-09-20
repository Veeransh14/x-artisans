import React from 'react';

const StarIcon = ({ filled = false }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-400">
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
  </svg>
);

const LocationIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const AwardIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-600">
    <circle cx="12" cy="8" r="7" />
    <polyline points="8.21,13.89 7,23 12,20 17,23 15.79,13.88" />
  </svg>
);

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m18 6-12 12" />
    <path d="m6 6 12 12" />
  </svg>
);

export const ArtistProfile = ({ artist, artworks, onClose, onArtworkClick }) => {
  const artistArtworks = artworks.filter(artwork => artwork.artist === artist.name);
  
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <StarIcon key={i} filled={i < Math.floor(rating)} />
    ));
  };

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between rounded-t-2xl">
          <h2 className="text-2xl font-bold text-gray-900">Artist Profile</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="p-6">
          {/* Artist Header */}
          <div className="flex items-start space-x-6 mb-8">
            <div className="w-24 h-24 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-3xl">{artist.name.charAt(0)}</span>
            </div>
            
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{artist.name}</h1>
              <p className="text-lg text-amber-600 font-medium mb-2">{artist.specialization}</p>
              
              <div className="flex items-center space-x-4 mb-3">
                <div className="flex items-center space-x-1">
                  {renderStars(artist.rating)}
                  <span className="text-sm text-gray-600 ml-1">({artist.rating})</span>
                </div>
                <div className="flex items-center space-x-1">
                  <LocationIcon />
                  <span className="text-sm text-gray-600">{artist.location}</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-6 text-sm text-gray-600">
                <div className="flex items-center space-x-1">
                  <AwardIcon />
                  <span>{artist.experience} Experience</span>
                </div>
                <span>{artist.totalWorks} Artworks</span>
              </div>
            </div>
          </div>

          {/* Artist Bio */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">About the Artist</h3>
            <p className="text-gray-700 leading-relaxed mb-4">{artist.bio}</p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Education</h4>
                <p className="text-sm text-gray-600">{artist.education}</p>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Exhibitions</h4>
                <p className="text-sm text-gray-600">{artist.exhibitions}</p>
              </div>
            </div>
          </div>

          {/* Artist's Artworks */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Artworks by {artist.name} ({artistArtworks.length})
            </h3>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {artistArtworks.map((artwork) => (
                <div
                  key={artwork.id}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => onArtworkClick(artwork)}
                >
                  <div className="aspect-w-4 aspect-h-3">
                    <img
                      src={artwork.imageUrl}
                      alt={artwork.title}
                      className="w-full h-48 object-cover"
                    />
                  </div>
                  
                  <div className="p-4">
                    <h4 className="font-semibold text-gray-900 mb-1">{artwork.title}</h4>
                    <p className="text-sm text-gray-600 mb-2">{artwork.yearCreated} • {artwork.technique}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-gray-900">₹{artwork.price}</span>
                      <div className="flex items-center space-x-1">
                        {renderStars(artwork.rating)}
                        <span className="text-xs text-gray-500">({artwork.rating})</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Artist */}
          <div className="mt-8 p-6 bg-amber-50 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Interested in this artist's work?</h3>
            <p className="text-gray-700 mb-4">
              Connect directly with {artist.name} to discuss custom commissions, 
              upcoming exhibitions, or to learn more about their artistic process.
            </p>
            <div className="flex space-x-3">
              <button className="bg-amber-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-amber-700 transition-colors">
                Contact Artist
              </button>
              <button className="bg-white text-amber-600 border border-amber-600 px-6 py-2 rounded-lg font-medium hover:bg-amber-50 transition-colors">
                Follow Artist
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};