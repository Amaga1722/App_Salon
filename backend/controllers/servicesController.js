import  Services  from "../models/Services.js"

import { validateObjectById, handleNotFoundError } from "../utils/index.js"

const createServices = async (req, res) => {
    if(Object.values(req.body).includes('')){
        const error= new Error('Todos los campos son obligatorios')
        return res.status(400).json({
            msg: error.message
        })
    }
    try {
        const service = new Services(req.body)
        await service.save
        res.json(
            {
                msg : 'El servicio se registró correctamente'
            }
        )
    } catch (error) {
        console.log(error)
    }
}
const getServices = async (req, res)=> {
try {
    const services = await Services.find()
    res.json(services)
} catch (error) {
    console.log(error)
}
}

const getServicesById = async(req, res) => {
    //Validar un object id
    const {id} = req.params

if(validateObjectById(id, res))return
    //validar que exista
const service = await Services.findById(id)
if(!service){
    return handleNotFoundError('El servicio no existe', res)
}
    //Mostrar el service
    res.json(service)
}

const updateService = async(req, res) => {
const {id} = req.params
if(validateObjectById(id, res))return
    //validar que exista
const service = await Services.findById(id)
if(!service){
    return handleNotFoundError('El servicio no existe', res)
}
//Escribimos el objeto con los valores nuevos
service.name = req.body.name || service.name
service.price = req.body.price || service.price
try {
    await service.save()
        res.json({
            msg: 'El servicio se actualizó correctamente'
        })
    
} catch (error) {
    console.log(error)
}
   
}

const deleteService = async (req, res)=> {
const {id} = req.params
//validamos el object
if(validateObjectById(id, res))return
//validamos q exista
const service = await Services.findById(id)
if(!service){
    return handleNotFoundError('El servicio no existe', res)
}
try {
     await service.deleteOne()
    res.json({
        msg: 'El servicio se eliminó correctamente'
    })
} catch (error) {
   console.log(error)
   res.status(500).json({
    msg: 'Hubo un error al eliminar el servicio'
   })
}
}


export {
    getServices,
    createServices,
    getServicesById,
    updateService,
    deleteService

}