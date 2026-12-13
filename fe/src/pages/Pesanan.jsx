
import { useEffect, useState } from "react";
import { Search, UserRound, CalendarDays, MapPin } from "lucide-react";
import "./Pesanan.css";

function Pesanan() {
  const [orders, setOrders] = useState([]);
  const [packages, setPackages] = useState([]);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [orderResponse, packageResponse] = await Promise.all([
          fetch("http://localhost:3001/pesanan"),
          fetch("/src/data/paket-katering.json"),
        ]);

        if (!orderResponse.ok || !packageResponse.ok) {
          throw new Error("Gagal mengambil data");
        }

        const orderData = await orderResponse.json();
        const packageData = await packageResponse.json();

        setOrders(orderData);
        setPackages(packageData);
        setSelected(orderData[0] || null);
      } catch (error) {
        console.error(error);
        setMessage("Gagal mengambil data pesanan.");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const filteredOrders = orders.filter((order) =>
    order.namaPelanggan.toLowerCase().includes(search.toLowerCase())
  );

  const selectedPackage = packages.find(
    (item) => String(item.id) === String(selected?.paketId)
  );

  async function handleConfirm() {
    if (!selected) return;

    try {
      const response = await fetch(
        `http://localhost:3001/pesanan/${selected.id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status: "Terkonfirmasi",
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Gagal mengonfirmasi pesanan");
      }

      const updatedOrder = await response.json();

      setOrders((prev) =>
        prev.map((order) =>
          order.id === updatedOrder.id ? updatedOrder : order
        )
      );

      setSelected(updatedOrder);
      setMessage("Pesanan berhasil dikonfirmasi!");
    } catch (error) {
      console.error(error);
      setMessage("Gagal mengonfirmasi pesanan.");
    }
  }

  return (
    <div className="pesanan">
      <section className="order-list">
        <div className="search-box">
          <Search size={18} />
          <input
            placeholder="Cari pesanan..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <h3>Daftar Pesanan</h3>

        {loading && <p>Memuat pesanan...</p>}

        {filteredOrders.map((order) => (
          <button
            className="order-item"
            key={order.id}
            onClick={() => {
              setSelected(order);
              setMessage("");
            }}
          >
            <b>#{order.id.slice(0, 8).toUpperCase()}</b>
            <span>{order.namaPelanggan}</span>
            <small>{order.status}</small>
          </button>
        ))}

        {!loading && filteredOrders.length === 0 && (
          <p>Pesanan tidak ditemukan.</p>
        )}
      </section>

      <section className="order-detail">
        <h2>Order Details</h2>

        {selected && (
          <>
            <div className="detail-item">
              <UserRound />
              <div>
                <small>Nama Pelanggan</small>
                <b>{selected.namaPelanggan}</b>
              </div>
            </div>

            <div className="detail-item">
              <CalendarDays />
              <div>
                <small>Detail Acara</small>
                <b>Belum tersedia</b>
              </div>
            </div>

            <div className="detail-item">
              <MapPin />
              <div>
                <small>Alamat</small>
                <b>Belum tersedia</b>
              </div>
            </div>

            <div className="package-box">
              <h3>{selectedPackage?.name || "Paket Katering"}</h3>
              <p>{selected.jumlahPorsi} Porsi</p>

              <p>
                Rp
                {(selected.totalHarga / selected.jumlahPorsi)
                  .toLocaleString("id-ID")}
                {" / porsi"}
              </p>

              <hr />

              <b>
                Total: Rp
                {selected.totalHarga.toLocaleString("id-ID")}
              </b>
            </div>

            <p>Status: <b>{selected.status}</b></p>

            <button
              className="confirm-button"
              onClick={handleConfirm}
              disabled={selected.status === "Terkonfirmasi"}
            >
              Konfirmasi Pesanan
            </button>

            {message && (
              <div className="confirm-message">{message}</div>
            )}
          </>
        )}

        {!loading && !selected && <p>Belum ada data pesanan.</p>}
      </section>
    </div>
  );
}

export default Pesanan;
