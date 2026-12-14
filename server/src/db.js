// One shared Prisma client to talk to the database
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default prisma;
