import {neon} from "@neondatabase/serverless";
export function getSql(){const url=process.env.DATABASE_URL;if(!url||!/^postgres(ql)?:\\/\\//i.test(url))throw new Error("DATABASE_URL is missing or is not a valid PostgreSQL URL.");return neon(url);}
export function send(res:any,status:number,data:unknown){return res.status(status).setHeader("Content-Type","application/json; charset=utf-8").send(data);}
export function body(req:any){return req.body&&typeof req.body==="object"?req.body:{};}
export function code(){return Math.random().toString(36).slice(2,8).toUpperCase();}