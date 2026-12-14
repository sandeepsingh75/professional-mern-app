import { asyncHandler } from "../utils/asyncHandler";


const healthcheck = asyncHandler( async (req, res)=>{
    // TODO: build a health check response that simply returns the Ok status as json with a message
})

export { healthcheck }