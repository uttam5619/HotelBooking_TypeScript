import type { createHotelDTO , deleteHotelDTO, getHotelDTO, updateHotelDTO} from "../dto/hotel.dto.js";
import Hotel from "../db/models/hotels.js";
import { GenericError, ResourceNotFoundError, ServerError } from "../utils/errors/error.js";



export async function createHotel (data:createHotelDTO){
    const hotel= await Hotel.create(data)
    if(!hotel){
        throw new ServerError(500,'Failed to create a hotel record into the database')
    }
    console.log(`A new hotel is inserted into database with following details ${hotel}`)
    return hotel
}

export async function getAllHotelInACity(){
    
}

export async function getAHotel(id:number){
    const hotel = await Hotel.findOne({
        where:{id:id}
    })
    if(!hotel){
        throw new ResourceNotFoundError(404,`failed to fetch a hotel with id ${id}`)
    }
    return hotel
}

export async function updateAHotel(data:updateHotelDTO){
    
}

export async function softDeleteAHotel(id:number){
    const hotel= await Hotel.findByPk(id)
    if(!hotel){
        throw new ResourceNotFoundError(404,`Hotel with id:${id} is not present in the database`)
    }
    hotel.deletedAt=new Date()
    await hotel.save()
    console.log(`Hotel with id:${id} is soft deleted`)
    return hotel
}

export async function deleteHotel(id:number){
    const hotel= await Hotel.findByPk(id)
    if(!hotel){
        throw new ResourceNotFoundError(404,`Hotel with id:${id} is not present in the database`)
    }
    await Hotel.destroy({
        where: { id: 1 }
    });
    console.log(`Hotel with id:${id} is deleted`)
}