import { db } from "./db";
import { inquiries, tryAtHomeRequests, type Inquiry, type InsertInquiry, type TryAtHomeRequest, type InsertTryAtHomeRequest } from "@shared/schema";

export interface IStorage {
  createInquiry(inquiry: InsertInquiry): Promise<Inquiry>;
  createTryAtHomeRequest(request: InsertTryAtHomeRequest): Promise<TryAtHomeRequest>;
}

export class DatabaseStorage implements IStorage {
  async createInquiry(insertInquiry: InsertInquiry): Promise<Inquiry> {
    const [inquiry] = await db.insert(inquiries).values(insertInquiry).returning();
    return inquiry;
  }

  async createTryAtHomeRequest(insertRequest: InsertTryAtHomeRequest): Promise<TryAtHomeRequest> {
    const [request] = await db.insert(tryAtHomeRequests).values(insertRequest).returning();
    return request;
  }
}

export const storage = new DatabaseStorage();
