import modernLivingImg from './../assets/modern_living.jpg';
import eleganceImg from './../assets/elegance.jpg';
import bravBlueImg from './../assets/BRAZILLIAN BLUE.jpg';

export const categories = [
  { id: 'floor', name: 'Floor Tiles', image: 'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?q=80&w=800&auto=format&fit=crop' },
  { id: 'wall', name: 'Wall Tiles', image: 'https://images.unsplash.com/photo-1615529328331-f8917597711f?q=80&w=800&auto=format&fit=crop' },
  { id: 'kitchen', name: 'Kitchen Tiles', image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=800&auto=format&fit=crop' },
];

export const products = [
  {
    id: 1,
    name: 'Carrara White Marble',
    category: 'floor',
    price: 45.99,
    image: eleganceImg,
    images: [
      eleganceImg,
      'https://images.unsplash.com/photo-1600585154340-be6199f68b0c?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&auto=format&fit=crop'
    ],
    description: 'Elegant white marble with subtle grey veining, perfect for a luxurious floor finish.',
    specs: { size: '600x600mm', material: 'Polished Porcelain', finish: 'High Gloss' }
  },
  {
    id: 2,
    name: 'Rustic Slate Grey',
    category: 'floor',
    price: 32.50,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600585154340-be6199f68b0c?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?q=80&w=800&auto=format&fit=crop'
    ],
    description: 'Durable and textured slate tiles for a rustic, natural look in your living spaces.',
    specs: { size: '300x600mm', material: 'Natural Stone', finish: 'Matte' }
  },
  {
    id: 3,
    name: 'Metro Subway Brick',
    category: 'wall',
    price: 18.00,
    image: 'https://images.unsplash.com/photo-1615529328331-f8917597711f?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1615529328331-f8917597711f?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1527359443443-84a48abc7df0?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600585154340-be6199f68b0c?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=800&auto=format&fit=crop'
    ],
    description: 'Classic bevelled edge subway tiles for a timeless kitchen or bathroom backsplash.',
    specs: { size: '100x200mm', material: 'Ceramic', finish: 'Glossy' }
  },
  {
    id: 4,
    name: 'Oak Wood Look Plank',
    category: 'floor',
    price: 38.00,
    image: bravBlueImg,
    images: [
      bravBlueImg,
      'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1534349762230-e0cadf78f5db?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600585154340-be6199f68b0c?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&auto=format&fit=crop'
    ],
    description: 'The warmth of wood with the durability of porcelain. Ideal for high traffic areas.',
    specs: { size: '200x1200mm', material: 'Porcelain', finish: 'Textured' }
  },
  {
    id: 5,
    name: 'Terrazzo Multi-Color',
    category: 'kitchen',
    price: 42.00,
    image: modernLivingImg,
    images: [
      modernLivingImg,
      'https://images.unsplash.com/photo-1600585154340-be6199f68b0c?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&auto=format&fit=crop'
    ],
    description: 'Modern terrazzo tiles with colorful speckles for a contemporary kitchen island or floor.',
    specs: { size: '600x600mm', material: 'Cement-based Porcelain', finish: 'Satin' }
  },
  {
    id: 6,
    name: 'Onyx Pearl Wall',
    category: 'wall',
    price: 55.00,
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1616137422495-1e902b78793c?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1617103023188-fb6c08d8b8b4?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1616486029423-aaa47a300076?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1616046229478-9901c5536a45?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?q=80&w=800&auto=format&fit=crop'
    ],
    description: 'Translucent onyx-effect tiles that create a stunning, high-end look for feature walls.',
    specs: { size: '800x1600mm', material: 'Onyx Porcelain', finish: 'Polished' }
  },
  {
    id: 7,
    name: 'Concrete Industrial Grey',
    category: 'floor',
    price: 28.00,
    image: bravBlueImg,
    images: [
      bravBlueImg,
      'https://images.unsplash.com/photo-1544006659-f0b21f04cb1d?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518481612222-68bbe828e5ec?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1590483734748-36112ce34bb3?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1504148455328-c376907d081c?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1523413363574-c3c444a16d78?q=80&w=800&auto=format&fit=crop'
    ],
    description: 'Modern industrial aesthetic with a cool concrete grey tone. Perfect for lofts and open spaces.',
    specs: { size: '600x1200mm', material: 'Porcelain', finish: 'Matte' }
  },
  {
    id: 8,
    name: 'Moroccan Azure Mosaic',
    category: 'wall',
    price: 65.00,
    image: eleganceImg,
    images: [
      eleganceImg,
      'https://images.unsplash.com/photo-1576016773942-0039e248f76d?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1599427303058-f04cbcf4756f?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1523213139764-647950c40461?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1616047006789-b7af5afb8c20?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1617104424032-b9bd6972d0e4?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1618221609143-9b0d3d526860?q=80&w=800&auto=format&fit=crop'
    ],
    description: 'Handcrafted-look mosaic tiles with intricate Moroccan patterns in vibrant azure blue.',
    specs: { size: '300x300mm', material: 'Glass/Ceramic', finish: 'Glazed' }
  }
];

export const blogPosts = [
  {
    id: 1,
    title: 'Top Tile Trends for 2026',
    date: 'April 10, 2026',
    excerpt: 'Explore the latest design shifts in the world of tiles, from large-format slabs to bold patterns.',
    content: 'Full content of the blog post about trends...',
    image: 'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 2,
    title: 'Maintenance Tips for Natural Stone',
    date: 'March 05, 2026',
    excerpt: 'Keep your stone tiles looking brand new with these simple cleaning and sealing tips.',
    content: 'Full content of the blog post about maintenance...',
    image: 'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?q=80&w=800&auto=format&fit=crop'
  }
];

export const testimonials = [
  { id: 1, name: 'John Doe', text: 'Sorona Tiles transformed our living room. The quality of the marble is unmatched.', role: 'Homeowner' },
  { id: 2, name: 'Sarah Miller', text: 'Fantastic service and a wide range of designs. Highly recommend for any renovation project.', role: 'Interior Designer' },
  { id: 3, name: 'Robert Wilson', text: 'The wood-look tiles are so realistic, even our guests can\'t tell the difference!', role: 'Architect' }
];


export const catalogs = [
  {
    id: 1,
    title: "Premium Floor Collection 2026",
    description: "Explore our latest oversized slabs and high-gloss finishes perfect for expansive living areas.",
    image: modernLivingImg,
    link: "#"
  },
  {
    id: 2,
    title: "Architectural Wall Series",
    description: "Discover textured, 3D, and acoustic wall tiles that bring depth to any commercial space.",
    image: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?q=80&w=800&auto=format&fit=crop",
    link: "#"
  },
  {
    id: 3,
    title: "Elegant Kitchen & Bath",
    description: "A curated selection of moisture-resistant ceramics, mosaics, and easy-to-clean surfaces.",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=800&auto=format&fit=crop",
    link: "#"
  }
];
