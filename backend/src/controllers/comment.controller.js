import { asyncHandler } from "../utils/asyncHandler";

const getVideoComments = asyncHandler(async(req, res)=>{
const {videoId} = req.params
const {page=1, limit=10} = req.query
  //TODO: get all comments for video
})

const addComment = asyncHandler(async(req, res)=>{

  //TODO: add a comment to Video
})

const updateComment = asyncHandler(async(req, res)=>{

  //TODO: update a comment
})

const deleteComment = asyncHandler(async(req, res)=>{

  //TODO: delete a comment
})

export { getVideoComments, addComment, updateComment, deleteComment }