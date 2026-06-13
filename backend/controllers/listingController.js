import Listing from '../models/Listing.js';

// @desc    Get all listings
// @route   GET /api/listings
// @access  Public
export const getListings = async (req, res) => {
  try {
    const listings = await Listing.find({}).populate('ownerId', 'name email');
    res.json(listings);
  } catch (error) {
    res.status(500).json({ error: 'Server Error' });
  }
};

// @desc    Get single listing
// @route   GET /api/listings/:id
// @access  Public
export const getListingById = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id).populate('ownerId', 'name email');
    if (listing) {
      res.json(listing);
    } else {
      res.status(404).json({ error: 'Listing not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Server Error' });
  }
};

// @desc    Create a listing
// @route   POST /api/listings
// @access  Private
export const createListing = async (req, res) => {
  try {
    let amenities = req.body.amenities;
    if (typeof amenities === 'string') {
      amenities = amenities.split(',').map(a => a.trim()).filter(a => a);
    }
    
    let images = [];
    if (req.files && req.files.length > 0) {
      images = req.files.map(file => file.path);
    } else if (req.body.images) {
      // Fallback if images were sent as string (e.g. from postman or mock)
      images = typeof req.body.images === 'string' ? req.body.images.split(',').map(i => i.trim()) : req.body.images;
    }

    const newListing = new Listing({
      ...req.body,
      amenities,
      images,
      ownerId: req.user._id
    });
    const createdListing = await newListing.save();
    res.status(201).json(createdListing);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create listing', details: error.message });
  }
};

// @desc    Update a listing
// @route   PUT /api/listings/:id
// @access  Private
export const updateListing = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);

    if (listing) {
      if (listing.ownerId.toString() !== req.user._id.toString()) {
        return res.status(401).json({ error: 'Not authorized to update this listing' });
      }

      let amenities = req.body.amenities;
      if (typeof amenities === 'string') {
        amenities = amenities.split(',').map(a => a.trim()).filter(a => a);
      } else if (amenities) {
        listing.amenities = amenities;
      }
      if (typeof req.body.amenities === 'string') {
          req.body.amenities = amenities;
      }

      if (req.files && req.files.length > 0) {
        req.body.images = req.files.map(file => file.path);
      } else if (typeof req.body.images === 'string') {
        req.body.images = req.body.images.split(',').map(i => i.trim());
      }

      Object.assign(listing, req.body);
      const updatedListing = await listing.save();
      res.json(updatedListing);
    } else {
      res.status(404).json({ error: 'Listing not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Server Error', details: error.message });
  }
};

// @desc    Delete a listing
// @route   DELETE /api/listings/:id
// @access  Private
export const deleteListing = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);

    if (listing) {
      if (listing.ownerId.toString() !== req.user._id.toString()) {
        return res.status(401).json({ error: 'Not authorized to delete this listing' });
      }

      await listing.deleteOne();
      res.json({ message: 'Listing removed' });
    } else {
      res.status(404).json({ error: 'Listing not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Server Error', details: error.message });
  }
};

// @desc    Get logged in user's listings
// @route   GET /api/listings/my-listings
// @access  Private
export const getMyListings = async (req, res) => {
  try {
    const listings = await Listing.find({ ownerId: req.user._id }).populate('ownerId', 'name email');
    res.json(listings);
  } catch (error) {
    res.status(500).json({ error: 'Server Error', details: error.message });
  }
};
