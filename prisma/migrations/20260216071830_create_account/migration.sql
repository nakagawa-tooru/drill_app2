-- CreateTable
CREATE TABLE "account" (
    "name" TEXT NOT NULL,
    "age" INTEGER NOT NULL,
    "place" TEXT NOT NULL,
    "sex" TEXT NOT NULL,

    CONSTRAINT "account_pkey" PRIMARY KEY ("name")
);
