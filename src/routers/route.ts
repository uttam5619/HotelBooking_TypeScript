import express from 'express'
import { v1Router } from './v1/v1Route.js'
export const applicationRouter = express.Router()

applicationRouter.use('/v1',v1Router)