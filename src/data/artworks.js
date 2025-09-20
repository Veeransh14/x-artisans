// Comprehensive artwork database for Artisan's Haven
export const artworks = [
  // Paintings by Arjun Mehta (Contemporary Artist)
  {
    id: 1,
    title: 'Monsoon Dreams',
    artist: 'Arjun Mehta',
    price: '35,000',
    category: 'painting',
    imageUrl: '/media/painting/Screenshot from 2025-09-19 14-44-24.png',
    description: 'A vibrant landscape capturing the essence of Indian monsoons with lush greens and dramatic skies. The painting evokes the joy and renewal that comes with the first rains, using bold brushstrokes and rich earth tones.',
    dimensions: '24" x 36"',
    materials: 'Oil on Canvas',
    technique: 'Contemporary Impressionism',
    yearCreated: '2023',
    rating: 4.8,
    reviews: [
      { id: 1, user: 'Priya Sharma', rating: 5, comment: 'Absolutely stunning! The monsoon mood is perfectly captured. Reminds me of my childhood in Kerala.', date: '2024-01-15' },
      { id: 2, user: 'Rajesh Kumar', rating: 4, comment: 'Beautiful work, the colors are so vivid and alive. Great addition to my collection.', date: '2024-01-10' },
      { id: 3, user: 'Meera Joshi', rating: 5, comment: 'This painting brings the essence of Indian rains into my living room. Love it!', date: '2024-01-05' }
    ],
    tags: ['landscape', 'monsoon', 'nature', 'contemporary'],
    availability: 'available',
    featured: true
  },
  {
    id: 2,
    title: 'Urban Rhythms',
    artist: 'Arjun Mehta',
    price: '42,000',
    category: 'painting',
    imageUrl: '/media/painting/Screenshot from 2025-09-19 14-44-47.png',
    description: 'A contemporary piece reflecting the bustling energy of modern Indian cities. The warm palette captures the golden hour light filtering through urban landscapes.',
    dimensions: '30" x 40"',
    materials: 'Acrylic on Canvas',
    technique: 'Mixed Media',
    yearCreated: '2024',
    rating: 4.7,
    reviews: [
      { id: 1, user: 'Ankit Gupta', rating: 5, comment: 'This painting perfectly captures the spirit of Mumbai! The energy is palpable.', date: '2024-02-01' },
      { id: 2, user: 'Kavya Reddy', rating: 4, comment: 'Love how it shows the beauty in urban chaos. Very relatable for city dwellers.', date: '2024-01-28' }
    ],
    tags: ['urban', 'contemporary', 'city', 'modern'],
    availability: 'available',
    featured: false
  },
  {
    id: 3,
    title: 'Spiritual Awakening',
    artist: 'Arjun Mehta',
    price: '38,000',
    category: 'painting',
    imageUrl: '/media/painting/Screenshot from 2025-09-19 14-46-05.png',
    description: 'An abstract interpretation of spiritual consciousness, using flowing forms and meditative colors. This piece explores the journey of self-discovery.',
    dimensions: '28" x 32"',
    materials: 'Mixed Media on Canvas',
    technique: 'Abstract Expressionism',
    yearCreated: '2023',
    rating: 4.6,
    reviews: [
      { id: 1, user: 'Dr. Sunita Iyer', rating: 5, comment: 'A deeply moving piece. It speaks to the soul and creates a meditative atmosphere.', date: '2024-01-20' }
    ],
    tags: ['abstract', 'spiritual', 'meditation', 'consciousness'],
    availability: 'available',
    featured: true
  },
  {
    id: 4,
    title: 'Kerala Backwaters',
    artist: 'Kavitha Nair',
    price: '28,000',
    category: 'painting',
    imageUrl: '/media/painting/Screenshot from 2025-09-19 14-46-21.png',
    description: 'A serene depiction of Kerala\'s famous backwaters, showcasing the tranquil beauty of coconut palms reflected in still waters.',
    dimensions: '20" x 24"',
    materials: 'Watercolor on Paper',
    technique: 'Traditional Watercolor',
    yearCreated: '2023',
    rating: 4.9,
    reviews: [
      { id: 1, user: 'Ravi Menon', rating: 5, comment: 'Takes me back to my hometown in Alleppey. Beautifully nostalgic!', date: '2024-02-05' },
      { id: 2, user: 'Lakshmi Pillai', rating: 5, comment: 'The water reflections are so realistic. Exceptional technique!', date: '2024-02-01' }
    ],
    tags: ['landscape', 'kerala', 'backwaters', 'traditional'],
    availability: 'available',
    featured: true
  },
  {
    id: 5,
    title: 'Temple Bells at Dawn',
    artist: 'Kavitha Nair',
    price: '45,000',
    category: 'painting',
    imageUrl: '/media/painting/Screenshot from 2025-09-19 14-46-39.png',
    description: 'A mystical painting capturing the sacred atmosphere of an ancient South Indian temple at sunrise.',
    dimensions: '36" x 48"',
    materials: 'Oil on Canvas',
    technique: 'Classical Realism',
    yearCreated: '2024',
    rating: 4.8,
    reviews: [
      { id: 1, user: 'Swami Krishnananda', rating: 5, comment: 'Captures the divine essence beautifully. A truly spiritual artwork.', date: '2024-01-25' }
    ],
    tags: ['temple', 'spiritual', 'dawn', 'traditional'],
    availability: 'available',
    featured: false
  },

  // Pottery Collection
  {
    id: 6,
    title: 'Terracotta Elegance',
    artist: 'Ramesh Kumhar',
    price: '9,500',
    category: 'pottery',
    imageUrl: '/media/pottery/Screenshot from 2025-09-19 14-49-58.png',
    description: 'A beautifully crafted terracotta vase featuring traditional Indian motifs and natural earth tones.',
    dimensions: '8" H x 6" W',
    materials: 'Terracotta Clay, Natural Glaze',
    technique: 'Hand-thrown Pottery',
    yearCreated: '2024',
    rating: 4.9,
    reviews: [
      { id: 1, user: 'Deepika Agarwal', rating: 5, comment: 'Perfect for my puja room. The craftsmanship is exceptional!', date: '2024-02-10' },
      { id: 2, user: 'Vikram Singh', rating: 5, comment: 'Authentic Indian pottery at its finest. Love the traditional patterns.', date: '2024-02-08' }
    ],
    tags: ['terracotta', 'traditional', 'vase', 'handmade'],
    availability: 'available',
    featured: true
  },
  {
    id: 7,
    title: 'Rustic Serving Set',
    artist: 'Ramesh Kumhar',
    price: '12,000',
    category: 'pottery',
    imageUrl: '/media/pottery/Screenshot from 2025-09-19 14-50-14.png',
    description: 'A set of handcrafted earthenware bowls perfect for traditional Indian dining.',
    dimensions: 'Various sizes (4-8 inches)',
    materials: 'Earthenware, Unglazed',
    technique: 'Traditional Pottery',
    yearCreated: '2024',
    rating: 4.7,
    reviews: [
      { id: 1, user: 'Geeta Sharma', rating: 4, comment: 'Great for serving dal and sabzi. Keeps food warm naturally.', date: '2024-02-12' }
    ],
    tags: ['earthenware', 'serving', 'traditional', 'functional'],
    availability: 'available',
    featured: false
  },
  {
    id: 8,
    title: 'Festival Diyas Collection',
    artist: 'Ramesh Kumhar',
    price: '6,500',
    category: 'pottery',
    imageUrl: '/media/pottery/Screenshot from 2025-09-19 14-51-11.png',
    description: 'A collection of traditional oil lamps (diyas) perfect for Diwali and other Indian festivals.',
    dimensions: '2-4 inches each',
    materials: 'Clay, Traditional finish',
    technique: 'Hand-shaped Clay Work',
    yearCreated: '2023',
    rating: 4.8,
    reviews: [
      { id: 1, user: 'Rohit Jain', rating: 5, comment: 'Made our Diwali celebration extra special. Beautiful traditional designs!', date: '2024-01-30' }
    ],
    tags: ['diyas', 'festival', 'traditional', 'diwali'],
    availability: 'available',
    featured: true
  },
  {
    id: 9,
    title: 'Modern Planters',
    artist: 'Priya Kumbhar',
    price: '15,000',
    category: 'pottery',
    imageUrl: '/media/pottery/Screenshot from 2025-09-19 14-51-27.png',
    description: 'Contemporary ceramic planters that blend modern aesthetics with traditional Indian pottery techniques.',
    dimensions: '12" H x 14" W',
    materials: 'Stoneware, Glazed finish',
    technique: 'Contemporary Ceramics',
    yearCreated: '2024',
    rating: 4.6,
    reviews: [
      { id: 1, user: 'Neha Kapoor', rating: 4, comment: 'Perfect for my apartment garden. Modern yet rooted in tradition.', date: '2024-02-15' }
    ],
    tags: ['planters', 'modern', 'ceramic', 'contemporary'],
    availability: 'available',
    featured: false
  },
  {
    id: 10,
    title: 'Fusion Dinnerware',
    artist: 'Priya Kumbhar',
    price: '22,000',
    category: 'pottery',
    imageUrl: '/media/pottery/Screenshot from 2025-09-19 14-52-32.png',
    description: 'A contemporary dinnerware set that combines Indian pottery traditions with modern dining needs.',
    dimensions: 'Service for 4',
    materials: 'Stoneware, Food-safe glaze',
    technique: 'Modern Pottery',
    yearCreated: '2024',
    rating: 4.9,
    reviews: [
      { id: 1, user: 'Chef Sanjeev Kapoor', rating: 5, comment: 'Excellent for both traditional and modern plating. Highly recommended!', date: '2024-02-18' }
    ],
    tags: ['dinnerware', 'modern', 'functional', 'fusion'],
    availability: 'available',
    featured: true
  },

  // Sculpture Collection
  {
    id: 11,
    title: 'Ganesha in Meditation',
    artist: 'Vishnu Moorthy',
    price: '95,000',
    category: 'sculpture',
    imageUrl: '/media/sculpture/Screenshot from 2025-09-19 14-59-26.png',
    description: 'A contemplative bronze sculpture of Lord Ganesha in a meditative pose, crafted using traditional lost-wax casting techniques.',
    dimensions: '18" H x 12" W x 10" D',
    materials: 'Bronze, Traditional patina',
    technique: 'Lost-wax Casting',
    yearCreated: '2023',
    rating: 4.9,
    reviews: [
      { id: 1, user: 'Dr. Raghavan', rating: 5, comment: 'Exceptional craftsmanship! The spiritual energy is palpable. A masterpiece.', date: '2024-01-12' },
      { id: 2, user: 'Sita Devi', rating: 5, comment: 'Perfect for our home temple. The detailing is incredible.', date: '2024-01-08' }
    ],
    tags: ['ganesha', 'bronze', 'spiritual', 'traditional'],
    availability: 'available',
    featured: true
  },
  {
    id: 12,
    title: 'Dancing Shiva',
    artist: 'Vishnu Moorthy',
    price: '125,000',
    category: 'sculpture',
    imageUrl: '/media/sculpture/Screenshot from 2025-09-19 14-59-58.png',
    description: 'A dynamic bronze sculpture depicting Lord Shiva in his cosmic dance form, representing the eternal cycle of creation and destruction.',
    dimensions: '24" H x 18" W x 12" D',
    materials: 'Bronze, Gold leaf accents',
    technique: 'Traditional Bronze Casting',
    yearCreated: '2024',
    rating: 4.8,
    reviews: [
      { id: 1, user: 'Art Collector Mumbai', rating: 5, comment: 'Magnificent piece! The movement and energy are captured beautifully.', date: '2024-02-20' }
    ],
    tags: ['shiva', 'dance', 'bronze', 'cosmic'],
    availability: 'available',
    featured: true
  },
  {
    id: 13,
    title: 'Unity in Diversity',
    artist: 'Anjali Devi',
    price: '75,000',
    category: 'sculpture',
    imageUrl: '/media/sculpture/Screenshot from 2025-09-19 15-00-12.png',
    description: 'A modern sculpture celebrating India\'s cultural diversity through interwoven forms representing different communities.',
    dimensions: '20" H x 16" W x 8" D',
    materials: 'Mixed metals, Stone base',
    technique: 'Contemporary Sculpture',
    yearCreated: '2024',
    rating: 4.7,
    reviews: [
      { id: 1, user: 'Cultural Center Delhi', rating: 5, comment: 'Powerful message conveyed through beautiful artistry.', date: '2024-02-22' }
    ],
    tags: ['unity', 'diversity', 'contemporary', 'cultural'],
    availability: 'available',
    featured: false
  },
  {
    id: 14,
    title: 'Mother Earth',
    artist: 'Anjali Devi',
    price: '85,000',
    category: 'sculpture',
    imageUrl: '/media/sculpture/Screenshot from 2025-09-19 15-00-54.png',
    description: 'An environmental sculpture highlighting the relationship between humanity and nature, crafted from recycled materials.',
    dimensions: '22" H x 14" W x 10" D',
    materials: 'Recycled metals, Natural stones',
    technique: 'Eco-Art Sculpture',
    yearCreated: '2023',
    rating: 4.6,
    reviews: [
      { id: 1, user: 'Green Art Foundation', rating: 4, comment: 'Important message about environmental consciousness. Well executed.', date: '2024-01-18' }
    ],
    tags: ['environment', 'nature', 'recycled', 'contemporary'],
    availability: 'available',
    featured: true
  },
  {
    id: 15,
    title: 'Urban Meditation',
    artist: 'Kiran Soni',
    price: '65,000',
    category: 'sculpture',
    imageUrl: '/media/sculpture/Screenshot from 2025-09-19 15-01-50.png',
    description: 'A contemporary sculpture exploring the concept of finding peace and mindfulness in urban environments.',
    dimensions: '16" H x 12" W x 6" D',
    materials: 'Steel, Glass elements',
    technique: 'Modern Metalwork',
    yearCreated: '2024',
    rating: 4.5,
    reviews: [
      { id: 1, user: 'Mindfulness Center', rating: 4, comment: 'Beautifully captures the essence of urban meditation.', date: '2024-02-25' }
    ],
    tags: ['meditation', 'urban', 'contemporary', 'mindfulness'],
    availability: 'available',
    featured: false
  },
  {
    id: 16,
    title: 'Eternal Flame',
    artist: 'Kiran Soni',
    price: '55,000',
    category: 'sculpture',
    imageUrl: '/media/sculpture/Screenshot from 2025-09-19 15-02-05.png',
    description: 'A symbolic sculpture representing the eternal flame of knowledge and wisdom in Indian philosophy.',
    dimensions: '14" H x 10" W x 8" D',
    materials: 'Copper, Brass accents',
    technique: 'Metal Sculpture',
    yearCreated: '2023',
    rating: 4.7,
    reviews: [
      { id: 1, user: 'Philosophy Institute', rating: 5, comment: 'Perfect representation of eternal wisdom. Beautifully crafted.', date: '2024-01-22' }
    ],
    tags: ['flame', 'wisdom', 'philosophy', 'symbolic'],
    availability: 'available',
    featured: true
  },

  // Textile Collection
  {
    id: 17,
    title: 'Rajasthani Block Print',
    artist: 'Meera Devi',
    price: '18,000',
    category: 'textile',
    imageUrl: '/media/textile/Screenshot from 2025-09-19 15-05-10.png',
    description: 'Traditional Rajasthani block-printed textile featuring intricate patterns and natural dyes.',
    dimensions: '6 feet x 4 feet',
    materials: 'Cotton, Natural dyes',
    technique: 'Hand Block Printing',
    yearCreated: '2024',
    rating: 4.8,
    reviews: [
      { id: 1, user: 'Textile Enthusiast', rating: 5, comment: 'Authentic Rajasthani craftsmanship. The colors are vibrant and beautiful.', date: '2024-02-28' }
    ],
    tags: ['block-print', 'rajasthani', 'traditional', 'natural-dyes'],
    availability: 'available',
    featured: true
  },
  {
    id: 18,
    title: 'Indigo Dreams',
    artist: 'Meera Devi',
    price: '22,000',
    category: 'textile',
    imageUrl: '/media/textile/Screenshot from 2025-09-19 15-05-41.png',
    description: 'A stunning indigo-dyed textile showcasing traditional tie-dye techniques passed down through generations.',
    dimensions: '8 feet x 5 feet',
    materials: 'Handwoven cotton, Indigo dye',
    technique: 'Traditional Tie-Dye',
    yearCreated: '2023',
    rating: 4.9,
    reviews: [
      { id: 1, user: 'Heritage Collector', rating: 5, comment: 'Exceptional indigo work. The patterns are mesmerizing.', date: '2024-02-26' }
    ],
    tags: ['indigo', 'tie-dye', 'traditional', 'handwoven'],
    availability: 'available',
    featured: true
  },
  {
    id: 19,
    title: 'Contemporary Weave',
    artist: 'Lakshmi Textiles',
    price: '35,000',
    category: 'textile',
    imageUrl: '/media/textile/Screenshot from 2025-09-19 15-06-28.png',
    description: 'A modern interpretation of traditional Indian weaving techniques, combining contemporary design with heritage craftsmanship.',
    dimensions: '10 feet x 6 feet',
    materials: 'Silk, Cotton blend',
    technique: 'Contemporary Weaving',
    yearCreated: '2024',
    rating: 4.6,
    reviews: [
      { id: 1, user: 'Modern Art Lover', rating: 4, comment: 'Beautiful fusion of traditional and modern. Perfect for contemporary spaces.', date: '2024-03-01' }
    ],
    tags: ['contemporary', 'weaving', 'silk', 'modern'],
    availability: 'available',
    featured: false
  },
  {
    id: 20,
    title: 'Festival Tapestry',
    artist: 'Lakshmi Textiles',
    price: '28,000',
    category: 'textile',
    imageUrl: '/media/textile/Screenshot from 2025-09-19 15-07-29.png',
    description: 'A celebratory tapestry depicting various Indian festivals through colorful threads and intricate embroidery.',
    dimensions: '7 feet x 5 feet',
    materials: 'Cotton, Silk threads, Metallic accents',
    technique: 'Hand Embroidery',
    yearCreated: '2023',
    rating: 4.7,
    reviews: [
      { id: 1, user: 'Festival Organizer', rating: 5, comment: 'Captures the joy and colors of Indian festivals perfectly!', date: '2024-02-24' }
    ],
    tags: ['festival', 'tapestry', 'embroidery', 'celebration'],
    availability: 'available',
    featured: true
  }
];

// Artist profiles
export const artists = {
  'Arjun Mehta': {
    name: 'Arjun Mehta',
    bio: 'A contemporary artist known for capturing the essence of modern India through vibrant landscapes and urban scenes.',
    specialization: 'Contemporary Painting',
    experience: '15+ years',
    education: 'MFA from Jamia Millia Islamia, New Delhi',
    exhibitions: 'Featured in 25+ solo exhibitions across India and internationally',
    location: 'New Delhi, India',
    rating: 4.9,
    totalWorks: 3,
    avatar: '/api/placeholder/100/100'
  },
  'Kavitha Nair': {
    name: 'Kavitha Nair',
    bio: 'A traditional artist specializing in South Indian landscapes and temple scenes with delicate brushwork.',
    specialization: 'Traditional Painting',
    experience: '12+ years',
    education: 'BFA from Kerala University, Traditional Art Studies',
    exhibitions: 'Exhibited at National Gallery of Modern Art, Delhi',
    location: 'Kochi, Kerala',
    rating: 4.8,
    totalWorks: 2,
    avatar: '/api/placeholder/100/100'
  },
  'Ramesh Kumhar': {
    name: 'Ramesh Kumhar',
    bio: 'A master potter from Khurja, Uttar Pradesh, carrying forward generations of pottery traditions.',
    specialization: 'Traditional Pottery',
    experience: '20+ years',
    education: 'Traditional apprenticeship under master potters',
    exhibitions: 'Featured in craft fairs across North India',
    location: 'Khurja, Uttar Pradesh',
    rating: 4.8,
    totalWorks: 3,
    avatar: '/api/placeholder/100/100'
  },
  'Priya Kumbhar': {
    name: 'Priya Kumbhar',
    bio: 'A contemporary potter blending modern aesthetics with traditional Indian pottery techniques.',
    specialization: 'Contemporary Ceramics',
    experience: '8+ years',
    education: 'Diploma in Ceramic Arts, Modern pottery techniques',
    exhibitions: 'Featured in contemporary craft exhibitions',
    location: 'Pune, Maharashtra',
    rating: 4.7,
    totalWorks: 2,
    avatar: '/api/placeholder/100/100'
  },
  'Vishnu Moorthy': {
    name: 'Vishnu Moorthy',
    bio: 'A traditional sculptor specializing in Hindu deities using ancient lost-wax casting techniques.',
    specialization: 'Bronze Sculpture',
    experience: '25+ years',
    education: 'Traditional sculpture training, Lost-wax casting mastery',
    exhibitions: 'Temples and private collections across South India',
    location: 'Thanjavur, Tamil Nadu',
    rating: 4.9,
    totalWorks: 2,
    avatar: '/api/placeholder/100/100'
  },
  'Anjali Devi': {
    name: 'Anjali Devi',
    bio: 'A modern sculptor exploring themes of unity, diversity, and environmental consciousness.',
    specialization: 'Contemporary Sculpture',
    experience: '10+ years',
    education: 'MFA in Sculpture, Environmental Art Studies',
    exhibitions: 'Featured in contemporary art galleries and environmental art shows',
    location: 'Bangalore, Karnataka',
    rating: 4.6,
    totalWorks: 2,
    avatar: '/api/placeholder/100/100'
  },
  'Kiran Soni': {
    name: 'Kiran Soni',
    bio: 'A contemporary sculptor focusing on urban themes and meditation practices.',
    specialization: 'Modern Metalwork',
    experience: '7+ years',
    education: 'BFA in Sculpture, Modern metalworking techniques',
    exhibitions: 'Urban art galleries and mindfulness centers',
    location: 'Mumbai, Maharashtra',
    rating: 4.6,
    totalWorks: 2,
    avatar: '/api/placeholder/100/100'
  },
  'Meera Devi': {
    name: 'Meera Devi',
    bio: 'A traditional weaver from Rajasthan, specializing in block-printing and natural dyes.',
    specialization: 'Traditional Textiles',
    experience: '18+ years',
    education: 'Traditional textile training, Natural dye techniques',
    exhibitions: 'Craft fairs and heritage textile exhibitions',
    location: 'Jaipur, Rajasthan',
    rating: 4.8,
    totalWorks: 2,
    avatar: '/api/placeholder/100/100'
  },
  'Lakshmi Textiles': {
    name: 'Lakshmi Textiles',
    bio: 'A contemporary textile design house celebrating India\'s rich textile heritage.',
    specialization: 'Contemporary Textiles',
    experience: '15+ years',
    education: 'Textile design collective, Modern weaving techniques',
    exhibitions: 'Contemporary textile shows and design exhibitions',
    location: 'Chennai, Tamil Nadu',
    rating: 4.6,
    totalWorks: 2,
    avatar: '/api/placeholder/100/100'
  }
};

// Categories
export const categories = [
  { id: 'all', name: 'All Artworks', count: artworks.length },
  { id: 'painting', name: 'Paintings', count: artworks.filter(a => a.category === 'painting').length },
  { id: 'pottery', name: 'Pottery', count: artworks.filter(a => a.category === 'pottery').length },
  { id: 'sculpture', name: 'Sculptures', count: artworks.filter(a => a.category === 'sculpture').length },
  { id: 'textile', name: 'Textiles', count: artworks.filter(a => a.category === 'textile').length }
];