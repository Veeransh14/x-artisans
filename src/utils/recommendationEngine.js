// AI-powered recommendation engine for Artisan's Haven
export class RecommendationEngine {
  constructor() {
    this.userBehavior = this.loadUserBehavior();
    this.sessionStartTime = Date.now();
  }

  loadUserBehavior() {
    const saved = localStorage.getItem('artisanHavenBehavior');
    return saved ? JSON.parse(saved) : {
      viewedArtworks: {},
      timeSpent: {},
      artistViews: {},
      categoryPreferences: {},
      interactions: [],
      purchases: [],
      wishlist: [],
      searchHistory: [],
      lastVisit: null,
      totalSessions: 0
    };
  }

  saveBehavior() {
    this.userBehavior.lastVisit = Date.now();
    localStorage.setItem('artisanHavenBehavior', JSON.stringify(this.userBehavior));
  }

  // Track artwork view with time spent
  trackView(artwork, timeSpent = 0) {
    const artworkId = artwork.id.toString();
    const artistName = artwork.artist;
    const category = artwork.category;

    // Update view counts
    this.userBehavior.viewedArtworks[artworkId] = 
      (this.userBehavior.viewedArtworks[artworkId] || 0) + 1;

    // Track time spent (in seconds)
    this.userBehavior.timeSpent[artworkId] = 
      (this.userBehavior.timeSpent[artworkId] || 0) + Math.floor(timeSpent / 1000);

    // Track artist preferences
    this.userBehavior.artistViews[artistName] = 
      (this.userBehavior.artistViews[artistName] || 0) + 1;

    // Track category preferences with weighted scoring
    const timeWeight = Math.min(timeSpent / 10000, 2); // Max weight of 2 for 10+ seconds
    this.userBehavior.categoryPreferences[category] = 
      (this.userBehavior.categoryPreferences[category] || 0) + (1 + timeWeight);

    // Store detailed interaction
    this.userBehavior.interactions.push({
      artworkId,
      artistName,
      category,
      action: 'view',
      timestamp: Date.now(),
      timeSpent: Math.floor(timeSpent / 1000),
      sessionId: this.sessionStartTime
    });

    this.saveBehavior();
  }

  // Track specific interactions
  trackInteraction(artwork, interactionType, metadata = {}) {
    const interaction = {
      artworkId: artwork.id.toString(),
      artistName: artwork.artist,
      category: artwork.category,
      action: interactionType,
      timestamp: Date.now(),
      sessionId: this.sessionStartTime,
      ...metadata
    };

    this.userBehavior.interactions.push(interaction);

    // Special handling for different interaction types
    switch (interactionType) {
      case 'add_to_cart':
        this.userBehavior.categoryPreferences[artwork.category] += 3;
        this.userBehavior.artistViews[artwork.artist] += 2;
        break;
      case 'add_to_wishlist':
        if (!this.userBehavior.wishlist.includes(artwork.id.toString())) {
          this.userBehavior.wishlist.push(artwork.id.toString());
        }
        this.userBehavior.categoryPreferences[artwork.category] += 2;
        break;
      case 'purchase':
        this.userBehavior.purchases.push({
          artworkId: artwork.id.toString(),
          timestamp: Date.now(),
          price: artwork.price
        });
        this.userBehavior.categoryPreferences[artwork.category] += 5;
        this.userBehavior.artistViews[artwork.artist] += 3;
        break;
      case 'share':
        this.userBehavior.categoryPreferences[artwork.category] += 1.5;
        break;
      case 'search':
        this.userBehavior.searchHistory.push({
          query: metadata.query,
          timestamp: Date.now(),
          results: metadata.results || 0
        });
        break;
    }

    this.saveBehavior();
  }

  // Calculate similarity between two artworks
  calculateSimilarity(artwork1, artwork2) {
    let similarity = 0;
    
    // Artist similarity (highest weight)
    if (artwork1.artist === artwork2.artist) {
      similarity += 0.4;
    }
    
    // Category similarity
    if (artwork1.category === artwork2.category) {
      similarity += 0.25;
    }
    
    // Price range similarity
    const price1 = parseInt(artwork1.price.replace(/,/g, ''));
    const price2 = parseInt(artwork2.price.replace(/,/g, ''));
    const avgPrice = (price1 + price2) / 2;
    const priceDiff = Math.abs(price1 - price2) / avgPrice;
    similarity += (1 - Math.min(priceDiff, 1)) * 0.15;
    
    // Technique similarity
    if (artwork1.technique && artwork2.technique) {
      const tech1Words = artwork1.technique.toLowerCase().split(' ');
      const tech2Words = artwork2.technique.toLowerCase().split(' ');
      const commonWords = tech1Words.filter(word => tech2Words.includes(word));
      similarity += (commonWords.length / Math.max(tech1Words.length, tech2Words.length)) * 0.1;
    }

    // Tags similarity
    if (artwork1.tags && artwork2.tags) {
      const commonTags = artwork1.tags.filter(tag => artwork2.tags.includes(tag));
      similarity += (commonTags.length / Math.max(artwork1.tags.length, artwork2.tags.length)) * 0.1;
    }

    return similarity;
  }

  // Get personalized recommendations
  getRecommendations(allArtworks, currentArtwork = null, limit = 6) {
    const recommendations = [];
    
    // Get user preferences
    const topArtists = Object.entries(this.userBehavior.artistViews)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5)
      .map(([artist, views]) => ({ artist, views }));

    const topCategories = Object.entries(this.userBehavior.categoryPreferences)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 3)
      .map(([category, score]) => ({ category, score }));

    // Score each artwork
    allArtworks.forEach(artwork => {
      if (currentArtwork && artwork.id === currentArtwork.id) return;
      
      let score = 0;
      
      // Base score from artwork rating
      score += (artwork.rating - 4) * 0.1;
      
      // Artist preference score
      const artistPref = topArtists.find(a => a.artist === artwork.artist);
      if (artistPref) {
        const artistIndex = topArtists.findIndex(a => a.artist === artwork.artist);
        score += (0.4 - artistIndex * 0.08) * (artistPref.views / 10);
      }
      
      // Category preference score
      const categoryPref = topCategories.find(c => c.category === artwork.category);
      if (categoryPref) {
        const categoryIndex = topCategories.findIndex(c => c.category === artwork.category);
        score += (0.3 - categoryIndex * 0.1) * Math.min(categoryPref.score / 5, 1);
      }
      
      // Similarity to viewed artworks
      const viewedArtworks = Object.keys(this.userBehavior.viewedArtworks);
      if (viewedArtworks.length > 0) {
        let totalSimilarity = 0;
        let weightedSimilarity = 0;
        
        viewedArtworks.forEach(viewedId => {
          const viewedArtwork = allArtworks.find(a => a.id.toString() === viewedId);
          if (viewedArtwork) {
            const similarity = this.calculateSimilarity(artwork, viewedArtwork);
            const viewWeight = this.userBehavior.viewedArtworks[viewedId];
            const timeWeight = (this.userBehavior.timeSpent[viewedId] || 0) / 30; // 30 seconds = weight 1
            
            totalSimilarity += similarity;
            weightedSimilarity += similarity * (viewWeight + timeWeight);
          }
        });
        
        const avgSimilarity = totalSimilarity / viewedArtworks.length;
        const avgWeightedSimilarity = weightedSimilarity / viewedArtworks.length;
        score += (avgSimilarity * 0.2) + (avgWeightedSimilarity * 0.1);
      }
      
      // Boost for featured artworks
      if (artwork.featured) {
        score += 0.05;
      }
      
      // Boost for artworks in wishlist categories
      if (this.userBehavior.wishlist.length > 0) {
        const wishlistArtworks = allArtworks.filter(a => 
          this.userBehavior.wishlist.includes(a.id.toString())
        );
        const wishlistCategories = [...new Set(wishlistArtworks.map(a => a.category))];
        if (wishlistCategories.includes(artwork.category)) {
          score += 0.15;
        }
      }
      
      // Diversity factor - reduce score for overrepresented categories
      const categoryCount = recommendations.filter(r => r.artwork.category === artwork.category).length;
      if (categoryCount > 2) {
        score *= 0.8;
      }
      
      recommendations.push({ artwork, score });
    });

    // Sort by score and apply diversity
    const sorted = recommendations.sort((a, b) => b.score - a.score);
    
    // Apply diversity to ensure variety in recommendations
    const diversified = [];
    const categoryCount = {};
    
    for (const rec of sorted) {
      const category = rec.artwork.category;
      const currentCount = categoryCount[category] || 0;
      
      if (currentCount < Math.ceil(limit / 3) || diversified.length < limit) {
        diversified.push(rec);
        categoryCount[category] = currentCount + 1;
        
        if (diversified.length >= limit) break;
      }
    }
    
    return diversified.slice(0, limit).map(r => r.artwork);
  }

  // Get user insights and analytics
  getUserInsights() {
    const totalViews = Object.values(this.userBehavior.viewedArtworks).reduce((a, b) => a + b, 0);
    const totalTimeSpent = Object.values(this.userBehavior.timeSpent).reduce((a, b) => a + b, 0);
    
    const favoriteArtist = Object.entries(this.userBehavior.artistViews)
      .sort(([,a], [,b]) => b - a)[0];
    
    const favoriteCategory = Object.entries(this.userBehavior.categoryPreferences)
      .sort(([,a], [,b]) => b - a)[0];

    const avgTimePerArtwork = totalViews > 0 ? totalTimeSpent / totalViews : 0;
    
    // Calculate engagement level
    let engagementLevel = 'new';
    if (totalViews > 20 && totalTimeSpent > 300) engagementLevel = 'high';
    else if (totalViews > 10 && totalTimeSpent > 150) engagementLevel = 'medium';
    else if (totalViews > 3) engagementLevel = 'low';

    return {
      totalViews,
      totalTimeSpent,
      avgTimePerArtwork: Math.round(avgTimePerArtwork),
      favoriteArtist: favoriteArtist ? favoriteArtist[0] : null,
      favoriteCategory: favoriteCategory ? favoriteCategory[0] : null,
      engagementLevel,
      hasPreferences: totalViews > 3,
      wishlistCount: this.userBehavior.wishlist.length,
      purchaseCount: this.userBehavior.purchases.length,
      searchCount: this.userBehavior.searchHistory.length,
      returningUser: this.userBehavior.lastVisit && 
        (Date.now() - this.userBehavior.lastVisit) > 24 * 60 * 60 * 1000 // 24 hours
    };
  }

  // Get trending artworks based on recent interactions
  getTrendingArtworks(allArtworks, limit = 6) {
    const recentInteractions = this.userBehavior.interactions
      .filter(i => Date.now() - i.timestamp < 7 * 24 * 60 * 60 * 1000) // Last 7 days
      .reduce((acc, interaction) => {
        const id = interaction.artworkId;
        if (!acc[id]) acc[id] = { views: 0, interactions: 0 };
        
        if (interaction.action === 'view') acc[id].views++;
        else acc[id].interactions++;
        
        return acc;
      }, {});

    return Object.entries(recentInteractions)
      .map(([id, data]) => ({
        artwork: allArtworks.find(a => a.id.toString() === id),
        score: data.views + (data.interactions * 2)
      }))
      .filter(item => item.artwork)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map(item => item.artwork);
  }

  // Clear user data (for privacy)
  clearUserData() {
    localStorage.removeItem('artisanHavenBehavior');
    this.userBehavior = this.loadUserBehavior();
  }

  // Export user data (for privacy compliance)
  exportUserData() {
    return {
      ...this.userBehavior,
      exportDate: new Date().toISOString(),
      version: '1.0'
    };
  }
}