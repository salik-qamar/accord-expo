import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { MongoClient } from "mongodb";
import { MongoMemoryServer } from "mongodb-memory-server";
import { processEnquiry } from "@/lib/enquiries/service";
import type { EnquiryInput } from "@/lib/validation/enquiry";

let server:MongoMemoryServer; let client:MongoClient;
const input:EnquiryInput={name:"Asha Mehta",company:"Example Exports",email:"ASHA@example.com",phone:"",country:"India",interest:"exhibition",message:"We are exploring a food exhibition in Europe next year.",source:"/enquiry",privacyAccepted:true,website:""};

beforeAll(async()=>{server=await MongoMemoryServer.create();client=await MongoClient.connect(server.getUri())});
afterAll(async()=>{await client.close();await server.stop()});
beforeEach(async()=>{await client.db("test").dropDatabase()});

describe("enquiry persistence",()=>{
  it("stores once and treats a repeated idempotency key as a duplicate",async()=>{const db=client.db("test");await db.collection("enquiries").createIndex({idempotencyKey:1},{unique:true});const first=await processEnquiry(db,input,{ip:"127.0.0.1",idempotencyKey:"same-request-key",notifier:async()=>"skipped"});const second=await processEnquiry(db,input,{ip:"127.0.0.1",idempotencyKey:"same-request-key",notifier:async()=>"skipped"});expect(first.status).toBe("created");expect(second.status).toBe("duplicate");expect(await db.collection("enquiries").countDocuments()).toBe(1)});
  it("keeps the saved enquiry when notification fails",async()=>{const db=client.db("test");await db.collection("enquiries").createIndex({idempotencyKey:1},{unique:true});const result=await processEnquiry(db,input,{ip:"127.0.0.2",idempotencyKey:"notification-failure",notifier:async()=>"failed"});expect(result.notification).toBe("failed");expect((await db.collection("enquiries").findOne())?.notificationStatus).toBe("failed")});
  it("enforces the durable hourly submission limit",async()=>{const db=client.db("test");await db.collection("enquiries").createIndex({idempotencyKey:1},{unique:true});for(let i=0;i<5;i++)await processEnquiry(db,input,{ip:"127.0.0.3",idempotencyKey:`rate-key-${i}-long`,notifier:async()=>"skipped"});await expect(processEnquiry(db,input,{ip:"127.0.0.3",idempotencyKey:"rate-key-six-long",notifier:async()=>"skipped"})).rejects.toThrow("RATE_LIMITED")});
  it("does not report success if the database is unavailable",async()=>{const unavailable=new MongoClient("mongodb://127.0.0.1:1",{serverSelectionTimeoutMS:50});try{await expect(processEnquiry(unavailable.db("test"),input,{ip:"127.0.0.4",idempotencyKey:"db-failure-key-long",notifier:async()=>"skipped"})).rejects.toThrow()}finally{await unavailable.close()}});
});
