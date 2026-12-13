import { Router } from 'express';
import { getAllUsers, getCurrentUser, getUserChannelProfile, getWatchHistory, loginUser, logoutUser, refreshAccessToken, registerUser, updateAccountDetails, updateCoverImage, updateUserAvatar } from '../controllers/user.controller.js';
import {upload} from "../middlewares/multer.middleware.js";
import { verifyJWT } from '../middlewares/auth.middleware.js';

const router = Router();
router.route("/register").post(upload.fields([
    {   
        name:"avatar",
        maxCount:1
    },
    {
         name:"coverImage",
        maxCount:1
    }
]),registerUser)

router.route("/login").post(loginUser)
//secured routes
router.route("/logout").post(verifyJWT, logoutUser)
router.route("/refresh-token").post(refreshAccessToken)
router.route("/current-user").get(verifyJWT, getCurrentUser)
router.route("/get-users").get(getAllUsers)
router.route("/update-account-details").put(verifyJWT, updateAccountDetails)
router.route("/update-avatar").put(verifyJWT, upload.single("avatar"), updateUserAvatar)
router.route("/update-cover-image/:usernam").put(verifyJWT, upload.single("coverImage"), updateCoverImage)
router.route("/user-profile/:id").get(getUserChannelProfile)
router.route("/get-watch-history").get(verifyJWT, getWatchHistory)

export default router;