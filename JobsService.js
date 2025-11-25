// JobsService.js
// Final improved service code — Listing 13.15

const mongoose = require('mongoose');
const JobModel = mongoose.model('Job', require('../models/Job').Job);

exports.viewJobWithId = async function(id) {
  let job = await JobModel.findById(id);
  return job.toResultFormat();
};
