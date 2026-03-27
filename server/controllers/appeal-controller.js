const Appeal = require('../models/Appeal');

async function addAppeal(appeal) {
  return await Appeal.create(appeal);
}

async function getAppeals(sortBy = 'name', order = 'asc', page = 1, limit = 4) {
  const sortDirection = order === 'asc' ? 1 : -1;

  const skip = (page - 1) * limit;

  try {
    const [appeals, totalCount] = await Promise.all([
      Appeal.find()
        .sort({ [sortBy]: sortDirection })
        .skip(skip)
        .limit(limit),
      Appeal.countDocuments(),
    ]);

    return {
      appeals,
      lastPage: Math.ceil(totalCount / limit),
      currentPage: page,
      totalCount,
    };
  } catch (error) {
    throw new Error(`Error fetching appeals: ${error.message}`);
  }
}

module.exports = { addAppeal, getAppeals };
