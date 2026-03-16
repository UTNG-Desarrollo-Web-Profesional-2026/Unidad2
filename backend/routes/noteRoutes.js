const express = require('express');
const NoteController = require('../controllers/noteController');

const router = express.Router();

router.get('/', NoteController.getAll);
router.get('/date/:date', NoteController.getByDate);
router.get('/:id', NoteController.getById);
router.post('/', NoteController.create);
router.put('/:id', NoteController.update);
router.delete('/:id', NoteController.delete);

module.exports = router;