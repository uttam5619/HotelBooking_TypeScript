import express from 'express'
import type {Request, Response, NextFunction } from 'express'
import { checkRouteWorkingHandler, createHotelHandler,getHotelHandler } from '../../controllers/hotel.controller.js'

export const v1Router = express.Router()

// before passing it to controllers we also need to validate the request body.

v1Router.post('/hotel/create',createHotelHandler)
v1Router.get('/hotel/:id',getHotelHandler)
v1Router.get('/hotel/check',checkRouteWorkingHandler)

    
