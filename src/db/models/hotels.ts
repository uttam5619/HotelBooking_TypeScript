import {type InferAttributes, type InferCreationAttributes, type CreationOptional, INTEGER, FLOAT, STRING, DATE,} from "sequelize";
import { Model } from "sequelize";
import sequelizeConfig from "./sequelize.js";

class Hotel extends Model<InferAttributes<Hotel>, InferCreationAttributes<Hotel> >{
    declare id: CreationOptional<number>
    declare name:string
    declare address:string
    declare rating?:number
    declare description: string
    declare createdAt: CreationOptional<Date>
    declare updatedAt: CreationOptional<Date>
    declare deletedAt: CreationOptional<Date|null>
}

Hotel.init(
    {
        id:{
            type:INTEGER,
            autoIncrement:true,
            primaryKey:true,
        },
        name:{
            type:STRING,
            allowNull:false,
        },
        description:{
            type:STRING,
            allowNull:false,
        },
        address:{
            type:STRING,
            allowNull:false,
        },
        rating:{
            type:FLOAT,
            defaultValue:null,
        },
        createdAt:{
            type:DATE
        },
        updatedAt:{
            type:DATE
        },
        deletedAt:{
            type:DATE,
            defaultValue: null
        }
    },
    {
        tableName:'hotels',
        sequelize:sequelizeConfig,
        underscored:true,
        timestamps:true,
})

export default Hotel