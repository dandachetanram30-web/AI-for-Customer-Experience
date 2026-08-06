import Product from '../models/Product.js';

export const getProducts = async (req, res) => {
  try {
    const { category, search } = req.query;
    let query = {};

    if (category) {
      query.category = { $regex: category, $options: 'i' };
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } },
      ];
    }

    const products = await Product.find(query).sort({ createdAt: -1 });
    return res.status(200).json({ success: true, count: products.length, data: products });
  } catch (error) {
    console.error('Get Products Error:', error);
    return res.status(500).json({ success: false, message: 'Failed to fetch products' });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    return res.status(200).json({ success: true, data: product });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to fetch product' });
  }
};

export const createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    return res.status(201).json({ success: true, data: product });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

export const seedProducts = async (req, res) => {
  try {
    const sampleProducts = [
      {
        name: 'AuraSound Wireless Noise-Canceling Headphones',
        description: 'Premium over-ear wireless headphones with active noise cancellation, 30-hour battery life, and crystal-clear acoustic sound.',
        category: 'Audio',
        price: 199.99,
        stock: 45,
        tags: ['audio', 'wireless', 'headphones', 'noise-canceling'],
        rating: 4.8,
        imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
      },
      {
        name: 'PulseFit Pro Smartwatch',
        description: 'Advanced fitness smartwatch with continuous heart rate monitor, AMOLED touch display, GPS tracking, and 7-day battery life.',
        category: 'Wearables',
        price: 149.50,
        stock: 30,
        tags: ['fitness', 'smartwatch', 'wearables', 'health'],
        rating: 4.6,
        imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
      },
      {
        name: 'LuminaSmart RGB LED Desk Lamp',
        description: 'Ergonomic LED desk light featuring wireless smartphone charging base, touch control, customizable color temperatures, and energy saving.',
        category: 'Smart Home',
        price: 59.99,
        stock: 60,
        tags: ['lighting', 'smart home', 'desk', 'office'],
        rating: 4.5,
        imageUrl: 'https://images.unsplash.com/photo-1534073828943-f801091bb18c?w=500',
      },
      {
        name: 'Veloce Ultra-Slim Mechanical Keyboard',
        description: 'Compact 75% layout wireless mechanical keyboard with hot-swappable switches, RGB backlight, and multi-device Bluetooth pairing.',
        category: 'Electronics',
        price: 119.00,
        stock: 25,
        tags: ['keyboard', 'gaming', 'pc', 'mechanical'],
        rating: 4.9,
        imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500',
      },
      {
        name: 'EcoHydro Insulated Smart Water Bottle',
        description: 'Double-wall stainless steel water bottle with LED temperature indicator touch cap and hydration reminder alerts.',
        category: 'Lifestyle',
        price: 39.99,
        stock: 80,
        tags: ['fitness', 'hydration', 'bottle', 'eco'],
        rating: 4.4,
        imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500',
      },
      {
        name: 'VisionX 4K Ultra HD Streaming Camera',
        description: '1080p/4K high-definition webcam with auto-focus, dual noise-canceling stereo mics, and privacy shutter for streaming and conferencing.',
        category: 'Electronics',
        price: 89.99,
        stock: 40,
        tags: ['camera', 'webcam', 'streaming', 'electronics'],
        rating: 4.7,
        imageUrl: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500',
      },
    ];

    await Product.deleteMany({});
    const inserted = await Product.insertMany(sampleProducts);
    return res.status(201).json({ success: true, message: 'Products seeded successfully', count: inserted.length, data: inserted });
  } catch (error) {
    console.error('Seed Error:', error);
    return res.status(500).json({ success: false, message: 'Failed to seed products' });
  }
};
