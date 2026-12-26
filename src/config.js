import { config } from "dotenv";

config();


export const user = process.env.USER;
export const password = process.env.PASSWORD;
export const secretKey = process.env.SECRET_KEY;
export const port = process.env.PORT;
export const dbUrl = process.env.DATABASE_URL;
export const fromEmail = process.env.FROM_EMAIL;
