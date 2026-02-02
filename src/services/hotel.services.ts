import type { createHotelDTO , getHotelDTO} from "../dto/hotel.dto.js";
import { createHotel, getAHotel } from "../repository/hotel.repository.js";
import { BadRequestError } from "../utils/errors/error.js";



export async function createHotelService(data:createHotelDTO){
    const {name, description, address, rating} = data
    if(!name || !description || !address){
        throw new BadRequestError(400,`manndatory field(s) are missing name:${name}, description:${description}, address:${address}`)
    }
    const hotel = await createHotel(data)
    return hotel
}

export async function getHotelService(data:getHotelDTO){
    const {id}= data
    if(!id){
        throw new BadRequestError(400,`id is missing`)
    }
    const hotel = await getAHotel(id)
    return hotel
}