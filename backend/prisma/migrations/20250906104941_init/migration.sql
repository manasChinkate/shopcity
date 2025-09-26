-- CreateEnum
CREATE TYPE "public"."Role" AS ENUM ('admin', 'buyer', 'seller');

-- CreateTable
CREATE TABLE "public"."User" (
    "id" SERIAL NOT NULL,
    "userName" TEXT NOT NULL,
    "password" TEXT,
    "displayName" TEXT,
    "age" INTEGER NOT NULL,
    "role" "public"."Role" NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);
