

export type createHotelDTO ={
    name: string,
    description: string,
    address: string,
    rating?: number,
    createdAt?:Date,
    UpdatedAt?:Date
}

export type getHotelDTO ={
    id:number,
    name?:string
}

export type updateHotelDTO ={
    id:number,
    name?:string
}

export type deleteHotelDTO ={
    id:number,
    name?:string
}