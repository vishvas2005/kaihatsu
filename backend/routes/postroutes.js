const express = require('express')
const router = express.Router()
const protect = require('../middlewares/Authmiddleware')
const {createpost , likepost , unlikepost , comment , deletepost , deletecomment , smartfeed, getUserPosts} = require('../controllers/postcontroller')
const {getfeed} = require("../controllers/postcontroller")

router.post('/' , protect , createpost);
router.get('/' , protect , getfeed);
router.get('/user/:id' , protect , getUserPosts);

router.put('/:id/like' , protect , likepost);
router.put('/:id/unlike' , protect , unlikepost);
router.post('/:id/comment' , protect ,comment );

router.delete('/:id' , protect , deletepost)
router.delete('/:postId/comment/:commentId' , protect , deletecomment)

router.get('/feed' , protect , smartfeed);
module.exports = router;