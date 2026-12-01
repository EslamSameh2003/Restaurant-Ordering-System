export const publicCategories = [
  { name: 'Sushi Rolls', image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=700&q=80' },
  { name: 'Nigiri', image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=700&q=80' },
  { name: 'Sashimi', image: 'https://images.unsplash.com/photo-1563612116625-3012372fccce?auto=format&fit=crop&w=700&q=80' },
  { name: 'Combo Platters', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=700&q=80' },
]

export const publicMenuItems = [
  { name: 'Signature Roll', category: 'Sushi Rolls', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=900&q=85' },
  { name: 'Nigiri Selection', category: 'Nigiri', image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=900&q=85' },
  { name: 'Sashimi Selection', category: 'Sashimi', image: 'https://images.unsplash.com/photo-1563612116625-3012372fccce?auto=format&fit=crop&w=900&q=85' },
  { name: 'Sharing Platter', category: 'Combo Platters', image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=900&q=85' },
]

export const publicSignaturePlates = publicMenuItems.filter(item => item.name !== 'Sashimi Selection')
