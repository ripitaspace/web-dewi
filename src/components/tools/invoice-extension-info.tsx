import Link from "next/link";
import { getBlogPostBySlug } from "@/modules/cms";
import { INVOICE_EXTENSION_STORES } from "@/lib/invoice-extension";
import type { CoretaxBookmarkletKind } from "@/lib/invoice-bookmarklet";
import styles from "./invoice-extension-info.module.css";
import { InvoiceBookmarklet } from "./invoice-bookmarklet";

const features = [
  { title: "Pilih faktur", description: "Pindai tabel aktif dan pilih dokumen yang siap diproses." },
  { title: "Auto Rename", description: "Susun nama PDF dari data faktur dan WP aktif, dengan preview dan nomor awal yang dapat diatur." },
  { title: "Atur jeda", description: "Pilih Cepat 1 detik, Normal 3 detik, Kentang 8 detik, atau isi jeda sendiri." },
  { title: "Pantau antrean", description: "Lihat progres dan riwayat, lalu gunakan Pause atau Stop saat diperlukan." },
];

const steps = [
  { title: "Simpan bookmarklet", description: "Seret tombol ke Bookmark Bar atau salin kodenya ke URL bookmark baru." },
  { title: "Buka tabel faktur di Coretax", description: "Login ke Coretax dan buka menu Pajak Keluaran atau Pajak Masukan." },
  { title: "Pilih dan atur", description: "Jalankan bookmarklet, pilih faktur, atur jeda dan nomor awal, lalu periksa preview nama." },
  { title: "Mulai dan periksa", description: "Mulai antrean dan periksa nama serta file yang tersimpan di Download browser." },
];

interface InvoiceExtensionInfoProps {
  laptopKentang?: boolean;
  kind?: CoretaxBookmarkletKind;
}

export async function InvoiceExtensionInfo({ laptopKentang = false, kind = "invoice" }: InvoiceExtensionInfoProps) {
  if (kind === "withholding-slip") {
    return (
      <div className={styles.content}>
        <div className={styles.overview}>
          <section aria-labelledby="withholding-overview">
            <span className={styles.status}>Bookmarklet siap pakai · Browser desktop</span>
            <h2 id="withholding-overview" className={styles.title}>Download Bukti Potong Coretax Lebih Praktis</h2>
            <p className={styles.intro}>Unduh PDF bukti potong secara berurutan dari tabel Coretax yang sedang kamu buka. Proses berjalan langsung di browsermu tanpa login tambahan atau penyimpanan data oleh RIPITA.</p>
            <div className={styles.scope}>
              <span aria-hidden="true">↓</span>
              <p><strong>Satu halaman, satu antrean.</strong><br />Bookmarklet memproses bukti potong yang terlihat pada halaman tabel aktif. Untuk halaman berikutnya, kamu berpindah sendiri di Coretax.</p>
            </div>
          </section>

          <aside className={styles.install} aria-labelledby="withholding-install">
            <span className="eyebrow">CARA KERJA</span>
            <h2 id="withholding-install">Simpan sekali, pakai saat perlu.</h2>
            <p>Bookmarklet mengenali setiap baris melalui Nomor Pemotongan dan memicu tombol PDF yang siap digunakan satu per satu, dengan jeda 2 detik.</p>
            <p className={styles.installNote}>Setelah proses selesai, tetap periksa daftar Download browser. RIPITA hanya memicu tombol unduh dan tidak dapat menjamin file tersimpan oleh browser.</p>
          </aside>
        </div>

        <div className={styles.bookmarkletLayout}>
          <InvoiceBookmarklet kind="withholding-slip" />
        </div>

        <section className={styles.section} aria-labelledby="withholding-guide">
          <span className="eyebrow text-delima">PANDUAN PENGGUNAAN</span>
          <h2 id="withholding-guide">Empat langkah untuk mulai</h2>
          <ol className={styles.steps}>
            <li><h3>Simpan bookmarklet</h3><p>Seret tombol atau salin kode bookmarklet ke Bookmark Bar browser desktop.</p></li>
            <li><h3>Buka tabel Bukti Potong</h3><p>Login ke Coretax dan tampilkan daftar bukti potong yang ingin diunduh.</p></li>
            <li><h3>Pastikan tabel siap</h3><p>Pastikan Nomor Pemotongan dan tombol PDF terlihat pada setiap baris yang ingin diproses.</p></li>
            <li><h3>Jalankan dan periksa hasil</h3><p>Klik bookmarklet, ikuti progresnya, lalu cek daftar Download browser sebelum menjalankannya lagi.</p></li>
          </ol>
        </section>

        <div className={styles.footer}>
          <p>Bookmarklet tidak berpindah halaman atau memproses dokumen yang tidak terlihat. Jika browser meminta izin untuk beberapa unduhan, tinjau dan setujui sesuai kebutuhanmu.</p>
          <Link href="/karya" className="btn">← Kembali ke Karya</Link>
        </div>
      </div>
    );
  }

  const articleSlug = "download-faktur-pajak-otomatis";
  const article = await getBlogPostBySlug(articleSlug).catch(() => null);
  const articleImage = article?.image && !article.image.includes("data:image/svg")
    ? article.image
    : "/images/artworks/coretax-ripita-icon.png";
  const articleTopics = article?.topics?.length ? article.topics.slice(0, 3) : ["VAT IN", "VAT OUT", "CORETAX"];
  const articleTitle = article?.title || "⚡ Cara Download Faktur Pajak di Coretax Sekaligus Banyak dengan JavaScript";
  const articleExcerpt = article?.excerpt || "Panduan untuk menyiapkan bookmarklet dan mengunduh banyak Faktur Pajak dari Coretax.";
  const articleAuthor = article?.author || "pus";
  const articleDate = article?.date || "07 Sep 2026";
  const stores = [
    { name: "Chrome Web Store", browser: "Chrome", href: INVOICE_EXTENSION_STORES.chrome },
    { name: "Microsoft Edge Add-ons", browser: "Edge", href: INVOICE_EXTENSION_STORES.edge },
  ];
  const hasListing = stores.some((store) => store.href);

  return (
    <div className={styles.content}>
      <div>
        <section aria-labelledby="extension-overview">
          <span className={styles.status}>Smart Rename v0.2.4 · Bookmarklet browser desktop</span>
          <h2 id="extension-overview" className={styles.title}>Download Faktur Coretax Lebih Praktis</h2>
          <p className={styles.intro}>
            Pilih faktur Pajak Keluaran atau Pajak Masukan pada tabel Coretax, lalu jalankan unduhan berurutan dengan pilihan Auto Rename.
            {laptopKentang ? " 🥔 Pilih preset Kentang 8 detik untuk memberi jeda lebih panjang pada perangkat yang terasa lambat." : " Atur jeda dan pantau progres melalui panel bookmarklet."}
          </p>
          <div className={styles.scope}>
            <span aria-hidden="true">↓</span>
            <p><strong>Satu halaman, satu antrean.</strong><br />Dirancang untuk faktur pada halaman aktif. Untuk halaman berikutnya, kamu berpindah sendiri di Coretax.</p>
          </div>
        </section>

      </div>

      <div className={styles.bookmarkletLayout}>
        <InvoiceBookmarklet laptopKentang={laptopKentang} />
        <aside aria-label="Artikel terkait">
          <article className={`blog-card ${styles.articleCard}`}>
            <div className="blog-card-cover">
              <img src={articleImage} alt={articleTitle} />
            </div>
            <div className="blog-topic-row">
              {articleTopics.map((topic) => (
                <span className="topic-pill" key={topic}>{topic}</span>
              ))}
            </div>
            <h3 className="blog-title">
              <Link href={`/blog/${articleSlug}`}>{articleTitle}</Link>
            </h3>
            <p className="blog-excerpt">{articleExcerpt}</p>
            <div className="blog-card-foot">
              <div className="blog-card-byline">
                <img className="blog-author-avatar" src="/author-avatar.jpg" alt="" />
                <span className="blog-author">{articleAuthor}</span>
                <time className="blog-date">{articleDate}</time>
              </div>
              <Link className="blog-link" href={`/blog/${articleSlug}`}>Baca artikel <span aria-hidden="true">→</span></Link>
            </div>
          </article>
        </aside>
      </div>

      <section className={styles.section} aria-labelledby="extension-features">
        <span className="eyebrow text-delima">TENTANG BOOKMARKLET</span>
        <h2 id="extension-features">Fitur Smart Rename</h2>
        <ul className={styles.features}>
          {features.map((feature, index) => (
            <li key={feature.title} className={styles.feature}>
              <span className={styles.number} aria-hidden="true">0{index + 1}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="extension-guide">
        <span className="eyebrow text-delima">PANDUAN PENGGUNAAN</span>
        <h2 id="extension-guide">Empat langkah untuk mulai</h2>
        <p className={styles.guideNote}>Gunakan bookmarklet di browser desktop. Jika kamu sudah menyimpan versi lama, simpan ulang bookmarklet dari halaman ini untuk mendapatkan versi terbaru.</p>
        <ol className={styles.steps}>
          {steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.section} aria-labelledby="rename-format">
        <span className="eyebrow text-delima">FORMAT NAMA PDF</span>
        <h2 id="rename-format">Nama faktur lebih mudah dikenali</h2>
        <p className={styles.guideNote}>Urutannya: jenis dan nomor urut, tanggal, nama lawan transaksi, nama WP aktif, nomor faktur, lalu referensi jika tersedia.</p>
        <p className={styles.guideNote}><code>FPK001_20261222_PEMBELI_(NAMA WP)_1234567890123456_REFERENSI.pdf</code><br /><code>FPM001_20261222_PENJUAL_(NAMA WP)_1234567890123456.pdf</code></p>
        <p className={styles.guideNote}>Nama dapat dipertahankan seperti semula jika data atau unduhan tidak dapat dicocokkan. Periksa nama dan file di Download browser.</p>
      </section>

        <aside className={styles.install} aria-labelledby="extension-install">
          <span className="eyebrow">PILIHAN LAIN · EXTENSION</span>
          <h2 id="extension-install">Extension versi terpisah.</h2>
          <p>ZIP extension di bawah masih menggunakan versi sebelumnya dan belum memiliki Smart Rename v0.2.4. Gunakan bookmarklet di atas untuk Auto Rename dan pilihan dokumen.</p>
          <p id="extension-store-status">
            {hasListing
              ? "Pilih store yang sudah tersedia untuk membuka listing resmi extension."
              : "Belum diterbitkan di store. Sambil menunggu listing resmi, kamu bisa memasang versi uji secara manual dengan langkah di bawah."}
          </p>
          <div className={styles.stores}>
            {stores.map((store) => (
              <div key={store.browser} className={styles.store}>
                <span className={styles.storeName}>{store.name}</span>
                {store.href ? (
                  <a className={`btn primary ${styles.storeButton}`} href={store.href} target="_blank" rel="noopener noreferrer">
                    Pasang untuk {store.browser} <span aria-hidden="true">↗</span>
                    <span className="sr-only"> (membuka store di tab baru)</span>
                  </a>
                ) : (
                  <button className={`btn ${styles.storeButton}`} type="button" disabled aria-describedby="extension-store-status" aria-label={laptopKentang ? `Segera tersedia untuk laptop kentang — ${store.name}` : `Segera tersedia di store — ${store.name}`}>
                    {laptopKentang ? "Segera tersedia untuk laptop kentang" : "Segera tersedia di store"}
                  </button>
                )}
              </div>
            ))}
          </div>
          <div className={styles.manual}>
            <a className="btn primary" href="/tools/ripita-coretax-downloader.zip" download>Unduh ZIP extension</a>
            <ol>
              <li>Ekstrak file ZIP ke sebuah folder.</li>
              <li>Buka <code>chrome://extensions</code> (Edge: <code>edge://extensions</code>) dan aktifkan <strong>Developer mode</strong>.</li>
              <li>Klik <strong>Load unpacked</strong>, lalu pilih folder hasil ekstrak.</li>
              <li>Buka tabel Coretax, muat ulang halaman, lalu klik ikon extension.</li>
            </ol>
            <p>Ini versi uji. Browser akan menampilkan peringatan mode developer, dan pembaruan perlu diunduh ulang manual.</p>
          </div>
          <p className={styles.installNote}>Pemasangan memerlukan konfirmasi browser. Tombol di halaman ini membuka store resmi, bukan memasang extension secara langsung.</p>
        </aside>
      <div className={styles.footer}>
        <p>Bookmarklet memicu tombol pada halaman aktif; periksa daftar Download untuk memastikan file tersimpan. Untuk halaman tabel berikutnya, berpindahlah sendiri dan jalankan kembali.</p>
        <Link href="/karya" className="btn">← Kembali ke Karya</Link>
      </div>
    </div>
  );
}
