import { readFile } from "node:fs/promises";
import path from "node:path";
import { MongoClient } from "mongodb";
import { z } from "zod";

const exhibition=z.object({slug:z.string().regex(/^[a-z0-9-]+$/),title:z.string().min(3),description:z.string().min(80),startDate:z.iso.datetime({offset:true}),endDate:z.iso.datetime({offset:true}),timezone:z.string().min(3),city:z.string().min(2),country:z.string().min(2),venue:z.string().min(2),industry:z.string().min(2),organizer:z.string().min(2),accordRole:z.string().min(5),officialUrl:z.url(),lastVerified:z.iso.date(),status:z.enum(["scheduled","postponed","cancelled","completed"]),published:z.boolean(),image:z.string().optional(),brochureUrl:z.url().optional()}).refine(v=>new Date(v.endDate)>=new Date(v.startDate),"endDate must be on or after startDate");
const schema=z.array(exhibition);

const file=process.argv[2]||path.join(process.cwd(),"src/content/exhibitions.json");const uri=process.env.MONGODB_URI;const dbName=process.env.MONGODB_DB||"accord_expo";if(!uri)throw new Error("MONGODB_URI is required");const records=schema.parse(JSON.parse(await readFile(file,"utf8")));const client=await MongoClient.connect(uri);try{const collection=client.db(dbName).collection("exhibitions");await collection.createIndex({slug:1},{unique:true});for(const record of records)await collection.updateOne({slug:record.slug},{$set:{...record,updatedAt:new Date()}},{upsert:true});console.log(`Imported ${records.length} verified exhibition record(s).`)}finally{await client.close()}
