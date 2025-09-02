import { Request, Response } from "express";
import { Exception } from "../../../lib/Exceptions";
import { ImportScormDataService } from "../../../services/scorm/import-data";

export const ImportScormDataController = async (req: Request, res: Response) => {
    try {
        const response = await ImportScormDataService(req.file)
        
        return res.status(200).json(response)
    } catch (error) {
        return new Exception(error).response(res);
    }
}