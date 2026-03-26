const Product = require('../models/Product');

exports.createProduct = async (req, res) => {
  try {
    const { name, category, price, quantity, unit, description, cropType, usageDetails, latitude, longitude, address } = req.body;
    const { id: sellerId } = req.user;

    const product = new Product({
      name,
      description,
      category,
      price,
      quantity,
      unit,
      cropType,
      usageDetails,
      sellerId,
      location: {
        type: 'Point',
        coordinates: [longitude, latitude],
        address,
      },
    });

    await product.save();

    res.status(201).json({
      message: 'Product created successfully',
      product,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getNearbyProducts = async (req, res) => {
  try {
    const { latitude, longitude, radius = 10, category } = req.query;

    const radiusInMeters = radius * 1000;

    const query = {
      'location.coordinates': {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(longitude), parseFloat(latitude)],
          },
          $maxDistance: radiusInMeters,
        },
      },
      status: 'available',
    };

    if (category) {
      query.category = category;
    }

    const products = await Product.find(query)
      .populate('sellerId', 'name phone location')
      .limit(50);

    res.json({
      count: products.length,
      products,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id).populate('sellerId', 'name phone email location');

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, quantity, description } = req.body;

    const product = await Product.findByIdAndUpdate(
      id,
      { name, price, quantity, description },
      { new: true }
    );

    res.json({
      message: 'Product updated successfully',
      product,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    await Product.findByIdAndDelete(id);

    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.searchProducts = async (req, res) => {
  try {
    const { query, category, minPrice, maxPrice, sortBy = 'createdAt' } = req.query;

    const searchQuery = {
      status: 'available',
    };

    if (query) {
      searchQuery.$or = [
        { name: { $regex: query, $options: 'i' } },
        { description: { $regex: query, $options: 'i' } },
      ];
    }

    if (category) {
      searchQuery.category = category;
    }

    if (minPrice || maxPrice) {
      searchQuery.price = {};
      if (minPrice) searchQuery.price.$gte = parseFloat(minPrice);
      if (maxPrice) searchQuery.price.$lte = parseFloat(maxPrice);
    }

    const products = await Product.find(searchQuery)
      .populate('sellerId', 'name phone location')
      .sort({ [sortBy]: -1 })
      .limit(50);

    res.json({
      count: products.length,
      products,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getSellerProducts = async (req, res) => {
  try {
    const { id: sellerId } = req.user;

    const products = await Product.find({ sellerId })
      .sort({ createdAt: -1 });

    res.json({
      count: products.length,
      products,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.addReview = async (req, res) => {
  try {
    const { id: productId } = req.params;
    const { rating, comment } = req.body;
    const { id: buyerId } = req.user;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    product.reviews.push({
      buyerId,
      rating,
      comment,
      createdAt: new Date(),
    });

    // Update rating
    const avgRating = product.reviews.reduce((sum, r) => sum + r.rating, 0) / product.reviews.length;
    product.rating = Math.round(avgRating * 10) / 10;

    await product.save();

    res.json({
      message: 'Review added successfully',
      product,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
