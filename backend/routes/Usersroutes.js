const express = require('express')
const router = express.Router();
const protect = require('../middlewares/Authmiddleware')
const {getmyprofile , followuser , unfollowuser} = require("../controllers/usercontroller");

router.get("/check-auth", protect, (req, res) => {
    res.status(200).json({
      message: "Token is valid ✅",
      user: req.user
    });
  });

router.get("/me" , protect , getmyprofile)
router.put('/:id/follow' , protect ,followuser )
router.put('/:id/unfollow' , protect ,unfollowuser )


  module.exports = router;