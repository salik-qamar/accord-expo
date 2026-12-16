import { describe, expect, it } from "vitest";
import { enquirySchema } from "@/lib/validation/enquiry";

const valid = { name:"Asha Mehta", company:"Example Exports", email:"asha@example.com", phone:"+91 98765 43210", country:"India", interest:"exhibition" as const, message:"We are exploring a food exhibition in Europe next year.", source:"/enquiry", privacyAccepted:true as const, website:"" };

describe("enquiry validation",()=>{
  it("accepts a minimal valid business enquiry",()=>{expect(enquirySchema.safeParse(valid).success).toBe(true)});
  it("rejects markup and malformed contact data",()=>{const result=enquirySchema.safeParse({...valid,name:"<script>",email:"not-an-email"});expect(result.success).toBe(false)});
  it("requires meaningful detail and privacy acknowledgement",()=>{const result=enquirySchema.safeParse({...valid,message:"Too short",privacyAccepted:false});expect(result.success).toBe(false)});
});
