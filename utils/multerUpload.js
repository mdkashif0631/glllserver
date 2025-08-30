import multer from 'multer';
import path from 'path';
import os from 'os';

const tempDir = os.tmpdir(); // system temp directory

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, tempDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${file.fieldname}-${Date.now()}${ext}`);
  }
});

const upload = multer({ storage }).fields([
  { name: 'Developer_Logo' },
  { name: 'Main_Image' },
  { name: 'Image' },
  { name: 'Image01' },
  { name: 'Image02' },
  { name: 'Image03' },
  { name: 'Image04' },
  { name: 'Floor_Plan_bhk' },
  { name: 'Floor_Plan_bhk1' },
  { name: 'Floor_Plan_bhk2' },
  { name: 'Floor_Plan_bhk3' },
  { name: 'Floor_Plan_bhk4' },
  { name: 'Floor_Plan_bhk5' },
  { name: 'Floor_Plan_bhk6' },
  { name: 'Floor_Plan_bhk7' },
  { name: 'Floor_Plan_bhk8' },
  { name: 'Floor_Plan_Penthouse' },
  { name: 'Floor_Plan_Plot' },
  { name: 'Floor_Plan_Commercial' },
  { name: 'Master_Plan' },
  { name: 'Location_Map' },
  { name: 'Google_Map' },
]);

export default upload;
