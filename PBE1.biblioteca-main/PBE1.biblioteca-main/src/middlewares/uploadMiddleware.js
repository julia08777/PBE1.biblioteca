// Gerencia o envio das imagens de capa dos livros: confere se o arquivo é uma imagem
// (JPG ou PNG), cria um nome único para não sobrescrever outras fotos e salva na pasta "uploads/".
import multer from "multer";
import path from "path";
import fs from "fs";

const diretorioUploads = path.resolve("uploads");
fs.mkdirSync(diretorioUploads, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, diretorioUploads);
  },
  filename: (req, file, cb) => {
    const nomeUnico = Date.now() + path.extname(file.originalname);
    cb(null, nomeUnico);
  }
});

export const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const permitidos = ["image/jpeg", "image/png", "image/jpg"];
    if (permitidos.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Apenas imagens JPG ou PNG são permitidas."));
    }
  }
});