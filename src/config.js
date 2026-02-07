// Next.js automatically loads .env files
// No need for dotenv.config()

export const envConfig = {
    "URL": process.env.DOMAIN_URL,
    "ENCDECKEY": process.env.ENCDECKEY,
    "HASHKEY": process.env.HASHKEY,
    "API_PORT": process.env.API_PORT,
    "UPLOADPATHS": {
      "documents": "/uploads/documents/",
    }
}
