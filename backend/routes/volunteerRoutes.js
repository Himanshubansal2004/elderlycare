
const express = require('express');
const router = express.Router();
const volunteerController = require('../controllers/volunteerController');

router.get('/', volunteerController.getVolunteers);
router.post('/', volunteerController.createVolunteer);

module.exports = router;