

const createPlayList = asyncHandler( async(req, res)=>{
    const  {name, description} = req.body
    // TODO: create playlist
})

const getUserPlayList = asyncHandler( async(req, res)=>{
    const  {userId} = req.params
    // TODO: get user playlist
})

const getPlayListById = asyncHandler( async(req, res)=>{
    const  {playListId} = req.params
    // TODO: get playlist by id
})

const addVideoToPlayList = asyncHandler( async(req, res)=>{
    const  {playlistId, videoId} = req.params
    // TODO: Add video to playlist
})

const removeVideoFromPlaylist = asyncHandler( async(req, res)=>{
    const  {playListId, videoId} = req.params
    // TODO: remove video from playlist
})

const deletePlaylist = asyncHandler( async(req, res)=>{
    const  {playlistId} = req.params
    // TODO: delete playlist
})

const updatePlaylistDetails = asyncHandler( async(req, res)=>{
    const  {playListId} = req.params
    const {name, description} = req.body
    // TODO: update playlist details like name, description
})

export { createPlayList, getUserPlayList, getPlayListById, addVideoToPlayList, removeVideoFromPlaylist, deletePlaylist, updatePlaylistDetails}