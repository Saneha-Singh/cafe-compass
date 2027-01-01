
import dailyBrew from '../assets/cafes/daily-brew.jpg'
import greenBean from '../assets/cafes/green-bean.jpg'
import slowMornings from '../assets/cafes/slow-mornings.jpg'
import coffeeTales from '../assets/cafes/coffee-tales.jpg'

export const cafes = [
  {
    id: 'cafe-001',
    name: 'The Daily Brew',
    image: dailyBrew,
    category: 'Specialty Coffee',
    rating: 4.8,
    reviewCount: 324,
    priceLevel: 2,
    distance: 1.2,
    address: 'City Centre',
    isOpen: true,
    tags: ['Cozy', 'Work Friendly'],
    moods: ['work', 'alone'],
    description: 'A cozy little space for coffee lovers and creative minds.'
  },
  {
    id: 'cafe-002',
    name: 'The Green Bean',
    image: greenBean,
    category: 'Garden Café',
    rating: 4.6,
    reviewCount: 218,
    priceLevel: 2,
    distance: 2.4,
    address: 'Green Park',
    isOpen: true,
    tags: ['Outdoor', 'Aesthetic'],
    moods: ['outdoor', 'aesthetic', 'date'],
    description: 'Enjoy freshly brewed coffee surrounded by beautiful greenery.'
  },
  {
    id: 'cafe-003',
    name: 'Slow Mornings',
    image: slowMornings,
    category: 'Coffee & Bakery',
    rating: 4.9,
    reviewCount: 156,
    priceLevel: 3,
    distance: 3.1,
    address: 'Civil Lines',
    isOpen: false,
    tags: ['Quiet', 'Premium'],
    moods: ['alone', 'date', 'aesthetic'],
    description: 'A peaceful escape with artisan coffee and freshly baked pastries.'
  },
  {
    id: 'cafe-004',
    name: 'Coffee Tales',
    image: coffeeTales,
    category: 'Casual Café',
    rating: 4.5,
    reviewCount: 412,
    priceLevel: 1,
    distance: 0.8,
    address: 'Main Market',
    isOpen: true,
    tags: ['Affordable', 'Friends'],
    moods: ['hangout', 'work'],
    description: 'Good conversations, affordable coffee and a welcoming atmosphere.'
  }
]
