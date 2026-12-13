-- CreateTable
CREATE TABLE "pesanan" (
    "id" TEXT NOT NULL,
    "namaPelanggan" TEXT NOT NULL,
    "paketId" TEXT NOT NULL,
    "jumlahPaket" INTEGER NOT NULL,
    "jumlahPorsi" INTEGER NOT NULL,
    "totalHarga" INTEGER NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'Menunggu Konfirmasi',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "pesanan_pkey" PRIMARY KEY ("id")
);
