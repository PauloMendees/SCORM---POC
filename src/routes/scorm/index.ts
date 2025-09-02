import { Router } from "express";
import { urls } from "../urls";
import { ImportScormDataController } from "../../controllers/scorm/import-data";

const multer = require("multer");

const scormRouter = Router()
const upload = multer({ dest: "uploads/" });

scormRouter.post(urls.scorm.import, upload.single("scorm"), ImportScormDataController)

export { scormRouter }