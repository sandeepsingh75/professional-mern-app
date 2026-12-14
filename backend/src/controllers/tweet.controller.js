import { asyncHandler } from "../utils/asyncHandler"


const createTweet = asyncHandler( async(req, res)=>{
    const  {tweetId} = req.params
    // TODO: create tweet
})

const getUserTweets = asyncHandler( async(req, res)=>{
    const  {tweetId} = req.params
    // TODO: get user tweet
})

const updateTweet = asyncHandler( async(req, res)=>{
    const  {tweetId} = req.params
    // TODO: update tweet
})

const deleteTweet = asyncHandler( async(req, res)=>{
    const  {tweetId} = req.params
    // TODO: delete tweet
})

export {createTweet, getUserTweets, updateTweet, deleteTweet}