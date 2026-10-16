-- CreateTable
CREATE TABLE "GymRecord" (
    "id" SERIAL NOT NULL,
    "exercise" TEXT NOT NULL,
    "value" DOUBLE PRECISION NOT NULL,
    "unit" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "note" TEXT,
    "photo" TEXT,
    "memberId" INTEGER NOT NULL,

    CONSTRAINT "GymRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EventWin" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "place" TEXT NOT NULL,
    "description" TEXT,
    "eventDate" TIMESTAMP(3) NOT NULL,
    "photos" TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "memberId" INTEGER NOT NULL,

    CONSTRAINT "EventWin_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "GymRecord" ADD CONSTRAINT "GymRecord_memberId_fkey" FOREIGN KEY ("memberId") REFERENCES "Member"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EventWin" ADD CONSTRAINT "EventWin_memberId_fkey" FOREIGN KEY ("memberId") REFERENCES "Member"("id") ON DELETE CASCADE ON UPDATE CASCADE;

