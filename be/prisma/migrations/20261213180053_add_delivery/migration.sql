-- CreateTable
CREATE TABLE "deliveries" (
    "id" TEXT NOT NULL,
    "pesananId" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'Pesanan Dikonfirmasi',
    "alamat" TEXT,
    "namaPenerima" TEXT,
    "nomorPenerima" TEXT,
    "namaKurir" TEXT,
    "nomorKurir" TEXT,
    "waktuKedatangan" TEXT,
    "catatan" TEXT,
    "buktiUrl" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "deliveries_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "deliveries_pesananId_key" ON "deliveries"("pesananId");

-- AddForeignKey
ALTER TABLE "deliveries" ADD CONSTRAINT "deliveries_pesananId_fkey" FOREIGN KEY ("pesananId") REFERENCES "pesanan"("id") ON DELETE CASCADE ON UPDATE CASCADE;
