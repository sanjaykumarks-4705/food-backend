import multer from 'multer'
import fs from 'fs'

const storage = multer.diskStorage({
    destination: (req,file,cb) =>{
        const folder = req.body.folder;
        const uploadpath = `uploads/${folder}`;

        fs.mkdir(uploadpath, { recursive: true }, (err) => {
            if (err) {
                return cb(err);
            }
            cb(null, uploadpath);
        });
        cb(null,uploadpath);
    },

    filename: (req,file,cb)=>{
        cb(null,Date.now()+ "-"+ file.originalname);
    }
});
const upload = multer({
    storage: storage
});

export default upload