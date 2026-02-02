import type { Request, Response, NextFunction } from "express";
import { BadRequestError, GenericError, ServerError } from "../utils/errors/error.js";
import { createHotelService, getHotelService } from "../services/hotel.services.js";

export async function createHotelHandler(req:Request,res:Response,next:NextFunction){
    try{
        const hotelData = req.body
        if(!hotelData){
            throw new GenericError(200,'Bad Request', 'user has not provided the data')
        }
        const hotel = await createHotelService(hotelData)
        if(!hotel){
            throw new ServerError(500,'failed to create the hotel')
        }
        res.status(200).json({
            success:true,
            message:'Resource created sucessfully',
            data:hotel
        })
    }catch(err:any){
        next(err)
    }
}

export async function getHotelHandler(req:Request, res:Response, next:NextFunction){
    try{
        const data=req.params
        console.log(req.path)
        if(!data){
            throw new BadRequestError(400,'user has not provvided the data')
        }
        const hotel = await getHotelService(data)
        res.status(200).json({
            sucess:true,
            message:'hotel data fetched sucessfully',
            hotelData:hotel
        })
    }catch(err:any){
        next(err)
    }
}


export function checkRouteWorkingHandler(req:Request, res:Response){
    res.status(200).json({
        message:' routes are working'
    })
}