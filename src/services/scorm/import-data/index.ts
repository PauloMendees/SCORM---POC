import { Express } from "express";

const AdmZip = require("adm-zip");
const fs = require("fs");
const path = require("path");
const xml2js = require("xml2js");

export async function ImportScormDataService(file: Express.Multer.File) {
    const filePath = file.path;
    const extractPath = path.join(__dirname, "scorm_packages", Date.now().toString());
    fs.mkdirSync(extractPath, { recursive: true });

    // Extract ZIP
    const zip = new AdmZip(filePath);
    zip.extractAllTo(extractPath, true);

    // verify imsmanifest.xml
    const manifestPath = path.join(extractPath, "imsmanifest.xml");

    if (!fs.existsSync(manifestPath)) {
        throw new Error("imsmanifest.xml not found")
    }

    const xmlContent = fs.readFileSync(manifestPath, "utf8");
    const parser = new xml2js.Parser({ explicitArray: false });
    const result = await parser.parseStringPromise(xmlContent);

    const org = result.manifest.organizations.organization;
    const courseTitle = org.title;
    const items = Array.isArray(org.item) ? org.item : [org.item];

    // Delete temp files    
    fs.rm(extractPath, { recursive: true, force: true }, (err) => {
    if (err) console.error(err);
    });

    return {
        courseTitle,
        items,
        result
    }
}