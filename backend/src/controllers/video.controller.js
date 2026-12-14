import { asyncHandler } from "../utils/asyncHandler";

const getAllVideos = asyncHandler(async(req, res)=>{
  const { page=1, limit=10, query, sortBy, sortType, userId } = req.query;

  //TODO: get all videos based on query, sort, pagination
})

const publishVideo = asyncHandler(async (req, res)=>{
  const { title, description } = req.body;

  //TODO: get video, upload to cloudinary, create video
})

const getVideoByid = asyncHandler(async(req, res)=>{
  const { videoId } = req.params
  // TODO: get video by id
})

const updateVideo = asynchandler(async(req, res)=>{
  const { videoId } = req.params;

  // TODO: update video details like, title, description, thumbnail
})

const deleteVideo  = asyncHandler( async(req, res)=>{
  const { videoId } = req.params;
//TODO: delete video
})

const togglePublishStatus = asyncHandler( async (req, res) =>{
  const { videoId } = req.params;
  //TODO: Toggle video is publish or not
})

export { getAllVideos, publishVideo, getVideoByid, updateVideo, deleteVideo, togglePublishStatus }