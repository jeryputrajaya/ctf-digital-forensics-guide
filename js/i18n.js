/**
 * Bilingual EN/ID support.
 *
 * Approach: every translatable content block in index.html carries a
 * data-i18n="<key>" attribute; TRANSLATIONS maps each key to its full
 * innerHTML in both languages (terminal commands inside <code>/<pre>
 * are never translated). Attribute strings use data-i18n-attr="attr:key"
 * resolved against UI_STRINGS, which also covers runtime-generated text
 * (navigation, search status, theme/copy labels). English is the default;
 * the choice persists in localStorage under "forensics-lang".
 */

export const TRANSLATIONS = {
 "k0001": {
  "id": "Lewati ke konten",
  "en": "Skip to content"
 },
 "k0002": {
  "id": "<strong>Berkas Investigasi</strong>\n        <span>L4L_Hack999</span>",
  "en": "<strong>Case Files</strong>\n        <span>L4L_Hack999</span>"
 },
 "k0003": {
  "id": "Cari perintah",
  "en": "Search commands"
 },
 "k0004": {
  "id": "<i></i>Referensi Langsung · Kali Linux",
  "en": "<i></i>Live Reference · Kali Linux"
 },
 "k0005": {
  "id": "Panduan investigasi CTF Digital Forensics",
  "en": "CTF Digital Forensics Investigation Guide"
 },
 "k0006": {
  "id": "Kumpulan command terminal yang paling sering dipakai pemain CTF: identifikasi berkas, decoding berlapis, steganografi gambar & audio, file carving, bedah PCAP & memory dump, hingga artefak sistem dan Android. Setiap command dilengkapi fungsi, opsi, indikasi penggunaan, dan one-liner siap pakai. Bingung mulai dari mana? Lihat seksi <strong>Panduan Berdasarkan Tipe File</strong> untuk alur command berurutan lengkap dengan alternatifnya.",
  "en": "A collection of the terminal commands most frequently used by CTF players: file identification, layered decoding, image & audio steganography, file carving, PCAP & memory dump analysis, through to system and Android artifacts. Each command includes its function, options, usage indications, and ready-to-use one-liners. Not sure where to start? See the <strong>Guide by File Type</strong> section for sequential command workflows complete with alternatives."
 },
 "k0007": {
  "id": "<b>41+</b><span>Command &amp; Tool</span>",
  "en": "<b>41+</b><span>Command &amp; Tool</span>"
 },
 "k0008": {
  "id": "<b>6</b><span>Tahap Investigasi</span>",
  "en": "<b>6</b><span>Investigation Stages</span>"
 },
 "k0009": {
  "id": "<b>1-klik</b><span>Salin Perintah</span>",
  "en": "<b>1-click</b><span>Copy Command</span>"
 },
 "k0010": {
  "id": "<b>15</b><span>Tipe File Dipandu</span>",
  "en": "<b>15</b><span>Guided File Types</span>"
 },
 "k0011": {
  "id": "Tidak ada command yang cocok",
  "en": "No matching commands"
 },
 "k0012": {
  "id": "Coba kata kunci lain, misalnya <code>png</code>, <code>xor</code>, <code>pcap</code>, <code>apk</code>, atau <code>volatility</code>.",
  "en": "Try other keywords, for example <code>png</code>, <code>xor</code>, <code>pcap</code>, <code>apk</code>, or <code>volatility</code>."
 },
 "k0013": {
  "id": "Tahap 01",
  "en": "Stage 01"
 },
 "k0014": {
  "id": "Identifikasi File, Struktur Hex, Metadata & Timestamp",
  "en": "File Identification, Hex Structure, Metadata & Timestamps"
 },
 "k0015": {
  "id": "Jangan pernah memercayai ekstensi nama berkas di CTF. Validasi identitas asli berkas lewat <em>Magic Bytes</em>, periksa integritas chunk, serta baca seluruh metadata dan stempel waktu (MACB).",
  "en": "Never trust a filename extension in a CTF. Validate a file's true identity via its <em>Magic Bytes</em>, check chunk integrity, and read all metadata and timestamps (MACB)."
 },
 "k0016": {
  "id": "Format File",
  "en": "File Format"
 },
 "k0017": {
  "id": "Magic Bytes (Hex)",
  "en": "Magic Bytes (Hex)"
 },
 "k0018": {
  "id": "ASCII",
  "en": "ASCII"
 },
 "k0019": {
  "id": "Footer / Penutup",
  "en": "Footer / Trailer"
 },
 "k0020": {
  "id": "Catatan Umum di CTF",
  "en": "Common Notes in CTFs"
 },
 "k0021": {
  "id": "<strong>PNG</strong>",
  "en": "<strong>PNG</strong>"
 },
 "k0022": {
  "id": "<code>.PNG....</code>",
  "en": "<code>.PNG....</code>"
 },
 "k0023": {
  "id": "<code>49 45 4E 44 AE 42 60 82</code> (<code>IEND</code>)",
  "en": "<code>49 45 4E 44 AE 42 60 82</code> (<code>IEND</code>)"
 },
 "k0024": {
  "id": "Header sering dirusak, dimensi tinggi/lebar dikecilkan, atau disisipi file setelah <code>IEND</code>.",
  "en": "The header is often corrupted, the height/width dimensions are reduced, or a file is embedded after <code>IEND</code>."
 },
 "k0025": {
  "id": "<strong>JPEG / JPG</strong>",
  "en": "<strong>JPEG / JPG</strong>"
 },
 "k0026": {
  "id": "<code>FF D8 FF E0</code> / <code>FF D8 FF DB</code>",
  "en": "<code>FF D8 FF E0</code> / <code>FF D8 FF DB</code>"
 },
 "k0027": {
  "id": "<code>FF D9</code>",
  "en": "<code>FF D9</code>"
 },
 "k0028": {
  "id": "Sering memakai metadata EXIF, thumbnail tersembunyi, atau steganografi <code>steghide</code>.",
  "en": "Often uses EXIF metadata, hidden thumbnails, or <code>steghide</code> steganography."
 },
 "k0029": {
  "id": "<strong>GIF</strong>",
  "en": "<strong>GIF</strong>"
 },
 "k0030": {
  "id": "<code>GIF89a</code>",
  "en": "<code>GIF89a</code>"
 },
 "k0031": {
  "id": "Flag sering tersembunyi di salah satu frame animasi (pecah dengan <code>convert</code>).",
  "en": "The flag is often hidden in one of the animation frames (split them with <code>convert</code>)."
 },
 "k0032": {
  "id": "<strong>BMP</strong>",
  "en": "<strong>BMP</strong>"
 },
 "k0033": {
  "id": "<code>BM</code>",
  "en": "<code>BM</code>"
 },
 "k0034": {
  "id": "- (Ukuran di header)",
  "en": "- (Size in header)"
 },
 "k0035": {
  "id": "Jika header DIB berukuran 124 byte, konversi dulu ke PNG sebelum dipindai <code>zsteg</code>.",
  "en": "If the DIB header is 124 bytes, convert to PNG first before scanning with <code>zsteg</code>."
 },
 "k0036": {
  "id": "<strong>ZIP / DOCX / APK</strong>",
  "en": "<strong>ZIP / DOCX / APK</strong>"
 },
 "k0037": {
  "id": "<code>PK..</code>",
  "en": "<code>PK..</code>"
 },
 "k0038": {
  "id": "Paling sering ditempel di belakang gambar (<em>appended archive</em>).",
  "en": "Most often appended to the end of an image (<em>appended archive</em>)."
 },
 "k0039": {
  "id": "<strong>GZIP / RAR / 7z</strong>",
  "en": "<strong>GZIP / RAR / 7z</strong>"
 },
 "k0040": {
  "id": "<code>1F 8B</code> / <code>52 61 72 21</code> / <code>37 7A BC AF</code>",
  "en": "<code>1F 8B</code> / <code>52 61 72 21</code> / <code>37 7A BC AF</code>"
 },
 "k0041": {
  "id": "<code>..</code> / <code>Rar!</code> / <code>7z¼¯</code>",
  "en": "<code>..</code> / <code>Rar!</code> / <code>7z¼¯</code>"
 },
 "k0042": {
  "id": "Sering berlapis-lapis (kompresi berulang ratusan kali).",
  "en": "Often layered repeatedly (compressed hundreds of times over)."
 },
 "k0043": {
  "id": "<strong>PDF</strong>",
  "en": "<strong>PDF</strong>"
 },
 "k0044": {
  "id": "<code>%PDF</code>",
  "en": "<code>%PDF</code>"
 },
 "k0045": {
  "id": "<code>25 25 45 4F 46</code> (<code>%%EOF</code>)",
  "en": "<code>25 25 45 4F 46</code> (<code>%%EOF</code>)"
 },
 "k0046": {
  "id": "Teks flag sering ditutupi kotak hitam atau berada di dalam object stream terkompresi.",
  "en": "Flag text is often covered by black boxes or located inside compressed object streams."
 },
 "k0047": {
  "id": "<strong>ELF (Linux Binary)</strong>",
  "en": "<strong>ELF (Linux Binary)</strong>"
 },
 "k0048": {
  "id": "<code>.ELF</code>",
  "en": "<code>.ELF</code>"
 },
 "k0049": {
  "id": "Program eksekusi Linux yang menyamar sebagai file data/gambar.",
  "en": "A Linux executable program disguised as a data/image file."
 },
 "k0050": {
  "id": "<strong>PCAP / PCAPNG</strong>",
  "en": "<strong>PCAP / PCAPNG</strong>"
 },
 "k0051": {
  "id": "Rekaman paket jaringan tanpa ekstensi <code>.pcap</code>.",
  "en": "A network packet capture without a <code>.pcap</code> extension."
 },
 "k0052": {
  "id": "<strong>SQLite Database</strong>",
  "en": "<strong>SQLite Database</strong>"
 },
 "k0053": {
  "id": "<code>SQLite f</code>",
  "en": "<code>SQLite f</code>"
 },
 "k0054": {
  "id": "File database aplikasi/browser yang menyimpan tabel kredensial atau flag.",
  "en": "An application/browser database file storing credential tables or flags."
 },
 "k0055": {
  "id": "<code>file</code>",
  "en": "<code>file</code>"
 },
 "k0056": {
  "id": "— Deteksi Tipe Asli Berkas",
  "en": "— Detect the True File Type"
 },
 "k0057": {
  "id": "Wajib Awal",
  "en": "Essential First Step"
 },
 "k0058": {
  "id": "Sintaks siap pakai",
  "en": "Ready-to-use syntax"
 },
 "k0059": {
  "id": "<svg class=\"ic-copy\" viewbox=\"0 0 24 24\" width=\"14\" height=\"14\"><path fill=\"currentColor\" d=\"M16 1H4a2 2 0 0 0-2 2v14h2V3h12V1zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 16H8V7h11v14z\"/></svg>\n              <span>Salin</span>",
  "en": "<svg class=\"ic-copy\" viewbox=\"0 0 24 24\" width=\"14\" height=\"14\"><path fill=\"currentColor\" d=\"M16 1H4a2 2 0 0 0-2 2v14h2V3h12V1zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 16H8V7h11v14z\"/></svg>\n              <span>Copy</span>"
 },
 "k0060": {
  "id": "Fungsi & penjelasan opsi",
  "en": "Function & option explanations"
 },
 "k0061": {
  "id": "<code>file</code>: Membaca <em>Magic Bytes</em> di awal berkas untuk menentukan format asli tanpa peduli ekstensi namanya.",
  "en": "<code>file</code>: Reads the <em>Magic Bytes</em> at the start of a file to determine its true format regardless of its filename extension."
 },
 "k0062": {
  "id": "<code>-b</code> (<em>brief</em>): Menampilkan hasil secara ringkas tanpa mengulang nama file.",
  "en": "<code>-b</code> (<em>brief</em>): Displays results concisely without repeating the filename."
 },
 "k0063": {
  "id": "<code>-i</code> (<em>mime</em>): Menampilkan tipe MIME (mis. <code>image/png</code>, <code>text/plain</code>) beserta charset-nya.",
  "en": "<code>-i</code> (<em>mime</em>): Displays the MIME type (e.g. <code>image/png</code>, <code>text/plain</code>) along with its charset."
 },
 "k0064": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Selalu jalankan pertama kali pada setiap file soal, terutama file tanpa ekstensi (bernama <code>file</code> atau <code>data.bin</code>) atau file yang gagal dibuka.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> Always run this first on every challenge file, especially files without an extension (named <code>file</code> or <code>data.bin</code>) or files that fail to open.</div>"
 },
 "k0065": {
  "id": "Kombinasi piping",
  "en": "Piping combination"
 },
 "k0066": {
  "id": "Memindai seluruh file di direktori hingga kedalaman 3 folder dan menyaring file biner non-teks.",
  "en": "Scans all files in a directory up to 3 folders deep and filters for non-text binary files."
 },
 "k0067": {
  "id": "<code>exiftool</code>",
  "en": "<code>exiftool</code>"
 },
 "k0068": {
  "id": "— Ekstraksi Metadata & Tag Tersembunyi",
  "en": "— Extract Metadata & Hidden Tags"
 },
 "k0069": {
  "id": "Metadata",
  "en": "Metadata"
 },
 "k0070": {
  "id": "<code>-a</code> (<em>allow duplicates</em>): Menampilkan seluruh tag metadata meskipun memiliki nama duplikat.",
  "en": "<code>-a</code> (<em>allow duplicates</em>): Displays all metadata tags even if they have duplicate names."
 },
 "k0071": {
  "id": "<code>-u</code> (<em>unknown</em>): Menampilkan tag kustom atau tidak standar yang sering disisipkan pembuat soal.",
  "en": "<code>-u</code> (<em>unknown</em>): Displays custom or non-standard tags often inserted by challenge authors."
 },
 "k0072": {
  "id": "<code>-g1</code> (<em>group</em>): Mengelompokkan metadata berdasarkan kategori lokasi (EXIF, XMP, File, Composite).",
  "en": "<code>-g1</code> (<em>group</em>): Groups metadata by location category (EXIF, XMP, File, Composite)."
 },
 "k0073": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Soal melibatkan foto kamera, PNG, PDF, atau audio dengan petunjuk seperti <em>\"who took this photo?\"</em>, <em>\"check author/GPS\"</em>, atau ukuran file sedikit lebih besar dari resolusinya.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> The challenge involves a camera photo, PNG, PDF, or audio with hints such as <em>\"who took this photo?\"</em>, <em>\"check author/GPS\"</em>, or a file size slightly larger than its resolution would suggest.</div>"
 },
 "k0074": {
  "id": "Menyaring langsung baris metadata yang paling sering berisi petunjuk atau potongan flag.",
  "en": "Directly filters the metadata lines most likely to contain clues or flag fragments."
 },
 "k0075": {
  "id": "<code>xxd / hexdump</code>",
  "en": "<code>xxd / hexdump</code>"
 },
 "k0076": {
  "id": "— Inspeksi Byte Hexadecimal & ASCII",
  "en": "— Inspect Hexadecimal Bytes & ASCII"
 },
 "k0077": {
  "id": "Hex Analysis",
  "en": "Hex Analysis"
 },
 "k0078": {
  "id": "<code>-l 64</code> / <code>-n 64</code>: Membatasi output hanya 64 byte pertama agar layar terminal tidak penuh.",
  "en": "<code>-l 64</code> / <code>-n 64</code>: Limits output to only the first 64 bytes so the terminal screen does not fill up."
 },
 "k0079": {
  "id": "<code>-g 1</code> (<em>groupsize</em>): Mengelompokkan tampilan per 1 byte (2 digit hex) agar pencocokan <em>Magic Bytes</em> sangat jelas.",
  "en": "<code>-g 1</code> (<em>groupsize</em>): Groups the display by 1 byte (2 hex digits) so matching <em>Magic Bytes</em> is very clear."
 },
 "k0080": {
  "id": "<code>-C</code> (<em>canonical</em>): Menampilkan kolom hex sekaligus terjemahan ASCII di sisi kanan pada <code>hexdump</code>.",
  "en": "<code>-C</code> (<em>canonical</em>): Displays hex columns alongside the ASCII translation on the right in <code>hexdump</code>."
 },
 "k0081": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Output <code>file</code> hanya bertuliskan <code>data</code>, muncul error <em>\"unsupported image format\"</em>, atau mengecek apakah ada data tambahan setelah footer file (<code>IEND</code> / <code>FF D9</code>).</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> The <code>file</code> output only says <code>data</code>, an <em>\"unsupported image format\"</em> error appears, or you need to check whether there is extra data after the file footer (<code>IEND</code> / <code>FF D9</code>).</div>"
 },
 "k0082": {
  "id": "Memeriksa 15 baris terakhir file untuk melihat apakah ada teks atau file lain setelah penutup <code>IEND</code>.",
  "en": "Checks the last 15 lines of the file to see whether there is text or another file after the closing <code>IEND</code>."
 },
 "k0083": {
  "id": "<code>dd + printf / hexedit</code>",
  "en": "<code>dd + printf / hexedit</code>"
 },
 "k0084": {
  "id": "— Perbaikan Header Rusak",
  "en": "— Repair Corrupted Headers"
 },
 "k0085": {
  "id": "File Repair",
  "en": "File Repair"
 },
 "k0086": {
  "id": "<code>printf 'ÿØ...'</code>: Mencetak byte mentah heksadesimal (contoh di atas untuk memperbaiki header JPEG).",
  "en": "<code>printf 'ÿØ...'</code>: Prints raw hexadecimal bytes (the example above repairs a JPEG header)."
 },
 "k0087": {
  "id": "<code>bs=1 seek=0 count=4</code>: Menulis tepat 4 byte mulai dari posisi byte ke-0 (awal file).",
  "en": "<code>bs=1 seek=0 count=4</code>: Writes exactly 4 bytes starting at byte position 0 (the start of the file)."
 },
 "k0088": {
  "id": "<code>conv=notrunc</code>: <strong>Sangat krusial!</strong> Mencegah <code>dd</code> memotong sisa isi berkas setelah byte yang ditimpa.",
  "en": "<code>conv=notrunc</code>: <strong>Absolutely critical!</strong> Prevents <code>dd</code> from truncating the rest of the file contents after the overwritten bytes."
 },
 "k0089": {
  "id": "<code>hexedit</code>: Editor hex interaktif di terminal (ketik hex baru, lalu tekan <code>Ctrl+X</code> dan <code>Y</code> untuk menyimpan).",
  "en": "<code>hexedit</code>: An interactive hex editor in the terminal (type the new hex, then press <code>Ctrl+X</code> and <code>Y</code> to save)."
 },
 "k0090": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Soal berjudul <em>\"Corrupted file\"</em> atau file gambar/arsip memiliki byte awal yang diubah menjadi nol atau karakter acak.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> A challenge titled <em>\"Corrupted file\"</em> or an image/archive file whose initial bytes have been changed to zeros or random characters.</div>"
 },
 "k0091": {
  "id": "Memperbaiki 8-byte signature PNG secara otomatis lalu langsung memverifikasi hasilnya dengan <code>file</code>.",
  "en": "Automatically repairs the 8-byte PNG signature and then immediately verifies the result with <code>file</code>."
 },
 "k0092": {
  "id": "<code>pngcheck</code>",
  "en": "<code>pngcheck</code>"
 },
 "k0093": {
  "id": "— Validasi Chunk & Dimensi PNG",
  "en": "— Validate PNG Chunks & Dimensions"
 },
 "k0094": {
  "id": "PNG Forensics",
  "en": "PNG Forensics"
 },
 "k0095": {
  "id": "<code>-v</code> (<em>verbose</em>): Menampilkan rincian offset setiap chunk (<code>IHDR</code>, <code>IDAT</code>, <code>tEXt</code>, <code>IEND</code>).",
  "en": "<code>-v</code> (<em>verbose</em>): Displays the offset details of each chunk (<code>IHDR</code>, <code>IDAT</code>, <code>tEXt</code>, <code>IEND</code>)."
 },
 "k0096": {
  "id": "<code>-t</code> (<em>text</em>): Menampilkan isi seluruh chunk komentar teks di dalam PNG.",
  "en": "<code>-t</code> (<em>text</em>): Displays the contents of all text comment chunks inside the PNG."
 },
 "k0097": {
  "id": "<code>-p</code> &amp; <code>-7</code>: Menampilkan informasi palet dan karakter non-ASCII secara aman.",
  "en": "<code>-p</code> &amp; <code>-7</code>: Displays palette information and non-ASCII characters safely."
 },
 "k0098": {
  "id": "<code>-f</code> (<em>force</em>): Tetap melanjutkan inspeksi meskipun ditemukan <em>CRC checksum error</em>.",
  "en": "<code>-f</code> (<em>force</em>): Continues the inspection even if a <em>CRC checksum error</em> is found."
 },
 "k0099": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Bagian bawah gambar PNG tampak terpotong (nilai <em>Height</em> pada chunk <code>IHDR</code> sengaja dikecilkan pembuat soal) atau muncul galat CRC.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> The bottom of a PNG image appears cut off (the <em>Height</em> value in the <code>IHDR</code> chunk was deliberately reduced by the challenge author) or a CRC error appears.</div>"
 },
 "k0100": {
  "id": "Menyoroti chunk yang rusak, nilai dimensi asli, dan pesan teks tersembunyi di struktur PNG.",
  "en": "Highlights corrupted chunks, the true dimension values, and hidden text messages in the PNG structure."
 },
 "k0101": {
  "id": "<code>pdftotext / qpdf</code>",
  "en": "<code>pdftotext / qpdf</code>"
 },
 "k0102": {
  "id": "— Bedah Dokumen & Stream PDF",
  "en": "— Dissect PDF Documents & Streams"
 },
 "k0103": {
  "id": "PDF Forensics",
  "en": "PDF Forensics"
 },
 "k0104": {
  "id": "<code>pdftotext ... -</code>: Mengekstrak seluruh lapisan teks di dalam PDF langsung ke stdout terminal (<code>-</code>), menembus kotak hitam penutup teks.",
  "en": "<code>pdftotext ... -</code>: Extracts the entire text layer inside the PDF directly to terminal stdout (<code>-</code>), penetrating black boxes covering text."
 },
 "k0105": {
  "id": "<code>qpdf --qdf</code>: Mendekompresi stream biner internal PDF agar objek tersembunyi bisa dibaca dengan <code>strings</code> atau <code>grep</code>.",
  "en": "<code>qpdf --qdf</code>: Decompresses the PDF's internal binary streams so hidden objects can be read with <code>strings</code> or <code>grep</code>."
 },
 "k0106": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Soal berupa dokumen PDF dengan bagian teks yang disensor kotak hitam, teks berwarna putih di atas latar putih, atau gambar berlapis di dalam PDF.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> The challenge is a PDF document with sections of text redacted by black boxes, white text on a white background, or layered images inside the PDF.</div>"
 },
 "k0107": {
  "id": "Mengekstrak teks tersembunyi di balik sensor PDF dan langsung menyaring format flag.",
  "en": "Extracts hidden text behind PDF redactions and directly filters for the flag format."
 },
 "k0108": {
  "id": "<code>stat</code>",
  "en": "<code>stat</code>"
 },
 "k0109": {
  "id": "— Analisis Stempel Waktu (MACB)",
  "en": "— Timestamp Analysis (MACB)"
 },
 "k0110": {
  "id": "Timeline",
  "en": "Timeline"
 },
 "k0111": {
  "id": "<code>stat</code>: Menampilkan informasi inode, ukuran blok, izin akses, serta timestamp lengkap (<em>Access, Modify, Change, Birth</em>) hingga presisi nanodetik.",
  "en": "<code>stat</code>: Displays inode information, block size, access permissions, and complete timestamps (<em>Access, Modify, Change, Birth</em>) down to nanosecond precision."
 },
 "k0112": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Terdapat ratusan file identik di dalam folder dan soal menanyakan file mana yang terakhir disentuh/dimodifikasi, atau flag dikodekan pada angka milidetik timestamp.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> There are hundreds of identical files in a folder and the challenge asks which file was last touched/modified, or the flag is encoded in the millisecond digits of a timestamp.</div>"
 },
 "k0113": {
  "id": "Mengurutkan seluruh berkas di direktori berdasarkan waktu modifikasi paling baru lengkap dengan nanodetik.",
  "en": "Sorts all files in a directory by most recent modification time, complete with nanoseconds."
 },
 "k0114": {
  "id": "<code>ent</code>",
  "en": "<code>ent</code>"
 },
 "k0115": {
  "id": "— Analisis Tingkat Keacakan Data",
  "en": "— Analyze Data Randomness Level"
 },
 "k0116": {
  "id": "Entropy Check",
  "en": "Entropy Check"
 },
 "k0117": {
  "id": "<code>ent</code>: Menghitung <em>entropy</em> (skala 0–8 bit per byte) dan uji statistik Chi-Square suatu berkas untuk menilai seberapa acak isinya.",
  "en": "<code>ent</code>: Calculates the <em>entropy</em> (scale of 0–8 bits per byte) and Chi-Square statistical test of a file to assess how random its contents are."
 },
 "k0118": {
  "id": "Entropy mendekati <code>8.0</code>: menandakan data terenkripsi, terkompresi, atau sudah memuat steganografi rapat — distribusi byte-nya nyaris seragam sempurna.",
  "en": "Entropy approaching <code>8.0</code>: indicates encrypted or compressed data, or data already containing dense steganography — its byte distribution is almost perfectly uniform."
 },
 "k0119": {
  "id": "Entropy jauh di bawah <code>8.0</code> (misalnya 4–6): menandakan teks, kode, atau gambar mentah yang belum diproses, sehingga payload tersembunyi dengan LSB klasik lebih mungkin ditemukan.",
  "en": "Entropy far below <code>8.0</code> (for example 4–6): indicates unprocessed text, code, or raw images, making a hidden payload using classic LSB more likely to be found."
 },
 "k0120": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Jalankan sebelum memilih strategi lanjutan, untuk memutuskan apakah berkas layak dicoba dibongkar passphrase-nya atau cukup di-<em>decode</em> dengan <code>strings</code>/<code>base64</code>, serta untuk menandai segmen anomali di tengah berkas gabungan.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> Run this before choosing a follow-up strategy, to decide whether the file is worth trying to crack its passphrase or whether it is enough to <em>decode</em> it with <code>strings</code>/<code>base64</code>, and to flag anomalous segments in the middle of a combined file.</div>"
 },
 "k0121": {
  "id": "Memindai entropy seluruh berkas hasil carving sekaligus, agar kandidat berkas terenkripsi atau arsip tersembunyi cepat terlihat.",
  "en": "Scan the entropy of all carved files at once, so candidates for encrypted files or hidden archives become visible quickly."
 },
 "k0122": {
  "id": "<code>compare (ImageMagick)</code>",
  "en": "<code>compare (ImageMagick)</code>"
 },
 "k0123": {
  "id": "— Diffing Visual Dua Berkas Serupa",
  "en": "— Visual Diffing of Two Similar Files"
 },
 "k0124": {
  "id": "Image Diff",
  "en": "Image Diff"
 },
 "k0125": {
  "id": "<code>compare</code>: Bagian dari paket ImageMagick, membandingkan dua gambar piksel demi piksel dan menghasilkan peta perbedaan visualnya.",
  "en": "<code>compare</code>: Part of the ImageMagick suite; it compares two images pixel by pixel and produces a visual map of their differences."
 },
 "k0126": {
  "id": "<code>-highlight-color red</code>: menandai setiap piksel yang berbeda dengan warna merah agar langsung terlihat oleh mata.",
  "en": "<code>-highlight-color red</code>: marks every differing pixel in red so it is immediately visible to the eye."
 },
 "k0127": {
  "id": "Versi numerik: <code>compare -metric AE asli.png modifikasi.png null: 2&gt;&amp;1</code> mencetak jumlah total piksel yang berbeda tanpa membuat gambar output.",
  "en": "Numeric version: <code>compare -metric AE asli.png modifikasi.png null: 2&gt;&amp;1</code> prints the total number of differing pixels without creating an output image."
 },
 "k0128": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Soal memberikan dua berkas gambar yang terlihat identik sekilas, misalnya bernama <code>before.png</code> &amp; <code>after.png</code>, atau <code>original</code> &amp; <code>edited</code> — flag biasanya disisipkan sebagai perubahan piksel kecil yang tidak kasat mata.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> The challenge provides two image files that look identical at a glance, for example named <code>before.png</code> &amp; <code>after.png</code>, or <code>original</code> &amp; <code>edited</code> — the flag is usually inserted as a small pixel change that is invisible to the eye.</div>"
 },
 "k0129": {
  "id": "Membuat peta perbedaan dengan toleransi noise 5% lalu langsung memeriksa statistik geometri area yang berubah.",
  "en": "Create a difference map with 5% noise tolerance, then immediately inspect the geometry statistics of the changed area."
 },
 "k0130": {
  "id": "Tahap 02",
  "en": "Stage 02"
 },
 "k0131": {
  "id": "Pencarian String, Filtering, OCR & Decoding Berlapis",
  "en": "String Searching, Filtering, OCR & Layered Decoding"
 },
 "k0132": {
  "id": "Mengekstrak karakter teks dari file biner, menyaring pola regex flag, membaca teks dari gambar menggunakan OCR, serta menerjemahkan berbagai lapisan sandi (Base64, Base32, Hex, Biner, ROT13, XOR).",
  "en": "Extract text characters from binary files, filter flag regex patterns, read text from images using OCR, and decode various encoding layers (Base64, Base32, Hex, Binary, ROT13, XOR)."
 },
 "k0133": {
  "id": "Jenis Encoding",
  "en": "Encoding Type"
 },
 "k0134": {
  "id": "Ciri Karakteristik",
  "en": "Characteristic Features"
 },
 "k0135": {
  "id": "Contoh String",
  "en": "Example String"
 },
 "k0136": {
  "id": "Command Decode Cepat",
  "en": "Quick Decode Command"
 },
 "k0137": {
  "id": "<strong>Base64</strong>",
  "en": "<strong>Base64</strong>"
 },
 "k0138": {
  "id": "<code>A-Z</code>, <code>a-z</code>, <code>0-9</code>, <code>+</code>, <code>/</code>, akhiran <code>=</code> atau <code>==</code>",
  "en": "<code>A-Z</code>, <code>a-z</code>, <code>0-9</code>, <code>+</code>, <code>/</code>, suffix <code>=</code> or <code>==</code>"
 },
 "k0139": {
  "id": "<code>YWNhZGVteXtmbGFnfQ==</code>",
  "en": "<code>YWNhZGVteXtmbGFnfQ==</code>"
 },
 "k0140": {
  "id": "<code>echo \"...\" | base64 -d</code>",
  "en": "<code>echo \"...\" | base64 -d</code>"
 },
 "k0141": {
  "id": "<strong>Base32</strong>",
  "en": "<strong>Base32</strong>"
 },
 "k0142": {
  "id": "Hanya huruf kapital <code>A-Z</code> dan angka <code>2-7</code>, akhiran <code>=</code>",
  "en": "Only uppercase letters <code>A-Z</code> and digits <code>2-7</code>, suffix <code>=</code>"
 },
 "k0143": {
  "id": "<code>MFRGGZDFNV4XUZLMMRQXIZL5</code>",
  "en": "<code>MFRGGZDFNV4XUZLMMRQXIZL5</code>"
 },
 "k0144": {
  "id": "<code>echo \"...\" | base32 -d</code>",
  "en": "<code>echo \"...\" | base32 -d</code>"
 },
 "k0145": {
  "id": "<strong>Hexadecimal</strong>",
  "en": "<strong>Hexadecimal</strong>"
 },
 "k0146": {
  "id": "Hanya angka <code>0-9</code> dan huruf <code>a-f</code>/<code>A-F</code> (jumlah genap)",
  "en": "Only digits <code>0-9</code> and letters <code>a-f</code>/<code>A-F</code> (even count)"
 },
 "k0147": {
  "id": "<code>echo \"...\" | xxd -r -p</code>",
  "en": "<code>echo \"...\" | xxd -r -p</code>"
 },
 "k0148": {
  "id": "<strong>Binary Text</strong>",
  "en": "<strong>Binary Text</strong>"
 },
 "k0149": {
  "id": "Hanya deretan angka <code>0</code> dan <code>1</code> (kelipatan 8 bit)",
  "en": "Only sequences of digits <code>0</code> and <code>1</code> (multiples of 8 bits)"
 },
 "k0150": {
  "id": "<code>python3 -c 'import sys; ...'</code>",
  "en": "<code>python3 -c 'import sys; ...'</code>"
 },
 "k0151": {
  "id": "<strong>ROT13 / Caesar</strong>",
  "en": "<strong>ROT13 / Caesar</strong>"
 },
 "k0152": {
  "id": "Struktur flag terlihat namun huruf tergeser (mis. <code>synt{...}</code>)",
  "en": "The flag structure is visible but the letters are shifted (e.g. <code>synt{...}</code>)"
 },
 "k0153": {
  "id": "<code>synt{ebg13_synt}</code>",
  "en": "<code>synt{ebg13_synt}</code>"
 },
 "k0154": {
  "id": "<code>tr 'A-Za-z' 'N-ZA-Mn-za-m'</code>",
  "en": "<code>tr 'A-Za-z' 'N-ZA-Mn-za-m'</code>"
 },
 "k0155": {
  "id": "<strong>URL Encoding</strong>",
  "en": "<strong>URL Encoding</strong>"
 },
 "k0156": {
  "id": "Banyak simbol persen diikuti 2 digit hex (<code>%7B</code>, <code>%7D</code>)",
  "en": "Many percent symbols followed by 2 hex digits (<code>%7B</code>, <code>%7D</code>)"
 },
 "k0157": {
  "id": "<code>academy%7Burl_decode%7D</code>",
  "en": "<code>academy%7Burl_decode%7D</code>"
 },
 "k0158": {
  "id": "<code>python3 -c 'import urllib.parse,sys; print(urllib.parse.unquote(sys.stdin.read()))'</code>",
  "en": "<code>python3 -c 'import urllib.parse,sys; print(urllib.parse.unquote(sys.stdin.read()))'</code>"
 },
 "k0159": {
  "id": "<code>strings</code>",
  "en": "<code>strings</code>"
 },
 "k0160": {
  "id": "— Ekstraksi Teks dari Berkas Biner",
  "en": "— Text Extraction from Binary Files"
 },
 "k0161": {
  "id": "<code>-n 6</code>: Hanya menampilkan urutan teks minimal 6 karakter untuk membuang karakter sampah biner.",
  "en": "<code>-n 6</code>: Only display text sequences of at least 6 characters, to discard binary garbage characters."
 },
 "k0162": {
  "id": "<code>-e s</code>: Encoding 7/8-bit ASCII standar. Gunakan <code>-e l</code> untuk teks 16-bit <em>Little Endian</em> (sangat sering ditemukan pada memory dump &amp; executable Windows).",
  "en": "<code>-e s</code>: Standard 7/8-bit ASCII encoding. Use <code>-e l</code> for 16-bit <em>Little Endian</em> text (very commonly found in memory dumps &amp; Windows executables)."
 },
 "k0163": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Langkah wajib setelah <code>file</code> dan <code>exiftool</code> pada seluruh berkas biner, gambar, PCAP, maupun memory dump.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> A mandatory step after <code>file</code> and <code>exiftool</code> on all binary files, images, PCAPs, and memory dumps.</div>"
 },
 "k0164": {
  "id": "Langsung menyaring kata kunci flag atau pola kurung kurawal dari jutaan baris string biner.",
  "en": "Directly filter flag keywords or curly-brace patterns from millions of lines of binary strings."
 },
 "k0165": {
  "id": "<code>grep</code>",
  "en": "<code>grep</code>"
 },
 "k0166": {
  "id": "— Pencarian Regex & Rekursif",
  "en": "— Regex & Recursive Searching"
 },
 "k0167": {
  "id": "Filtering",
  "en": "Filtering"
 },
 "k0168": {
  "id": "<code>-r</code> (<em>recursive</em>): Memindai seluruh file di dalam folder dan subfoldernya.",
  "en": "<code>-r</code> (<em>recursive</em>): Scan all files inside a folder and its subfolders."
 },
 "k0169": {
  "id": "<code>-n</code>: Menampilkan nomor baris tempat pola ditemukan.",
  "en": "<code>-n</code>: Display the line number where the pattern is found."
 },
 "k0170": {
  "id": "<code>-E</code>: Mengaktifkan <em>Extended Regular Expression</em>.",
  "en": "<code>-E</code>: Enable <em>Extended Regular Expression</em>."
 },
 "k0171": {
  "id": "<code>-o</code> (<em>only-matching</em>): Hanya mencetak potongan teks yang cocok dengan pola (mencegah terminal macet jika flag berada di 1 baris berisi 1 juta karakter).",
  "en": "<code>-o</code> (<em>only-matching</em>): Only print the text fragment matching the pattern (prevents the terminal from hanging if the flag is on 1 line containing 1 million characters)."
 },
 "k0172": {
  "id": "<code>-a</code> (<em>text</em>): Memperlakukan file biner seolah-olah file teks.",
  "en": "<code>-a</code> (<em>text</em>): Treat a binary file as if it were a text file."
 },
 "k0173": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Setelah mengekstrak arsip berisi ratusan file log, kode sumber, atau direktori hasil mount disk image.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> After extracting an archive containing hundreds of log files, source code, or a mounted disk image directory.</div>"
 },
 "k0174": {
  "id": "Menampilkan kata <code>password</code> beserta 3 baris sebelum dan sesudahnya (<code>-C 3</code>) untuk membaca konteks kredensial.",
  "en": "Display the word <code>password</code> along with the 3 lines before and after it (<code>-C 3</code>) to read the credential context."
 },
 "k0175": {
  "id": "<code>awk / tr / rev / uniq</code>",
  "en": "<code>awk / tr / rev / uniq</code>"
 },
 "k0176": {
  "id": "— Manipulasi & Pembersihan Teks",
  "en": "— Text Manipulation & Cleanup"
 },
 "k0177": {
  "id": "Text Wrangling",
  "en": "Text Wrangling"
 },
 "k0178": {
  "id": "<code>awk '{print $NF}'</code>: Mengambil kolom paling terakhir dari setiap baris.",
  "en": "<code>awk '{print $NF}'</code>: Take the very last column from each line."
 },
 "k0179": {
  "id": "<code>tr -d '\n\n '</code>: Menghapus newline dan spasi agar pecahan karakter menyatu menjadi satu string utuh.",
  "en": "<code>tr -d '\n\n '</code>: Remove newlines and spaces so character fragments merge into one intact string."
 },
 "k0180": {
  "id": "<code>rev</code>: Membalik urutan karakter per baris (mis. <code>}galf{FTC</code> → <code>CTF{flag}</code>).",
  "en": "<code>rev</code>: Reverse the character order per line (e.g. <code>}galf{FTC</code> → <code>CTF{flag}</code>)."
 },
 "k0181": {
  "id": "<code>sort | uniq -c | sort -n</code>: Menghitung frekuensi kemunculan baris untuk menemukan baris anomali yang hanya muncul 1 kali.",
  "en": "<code>sort | uniq -c | sort -n</code>: Count line occurrence frequency to find the anomalous line that appears only 1 time."
 },
 "k0182": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Pecahan flag tersebar di kolom log tertentu, dipisah per baris, ditulis terbalik, atau tersembunyi di antara ribuan baris log identik.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> Flag fragments are scattered in a specific log column, separated per line, written reversed, or hidden among thousands of identical log lines.</div>"
 },
 "k0183": {
  "id": "Menampilkan 10 baris paling langka/unik di dalam file log raksasa.",
  "en": "Display the 10 rarest/most unique lines in a giant log file."
 },
 "k0184": {
  "id": "<code>base64 / xxd -r -p</code>",
  "en": "<code>base64 / xxd -r -p</code>"
 },
 "k0185": {
  "id": "— Decoding Base64, Base32 & Hex",
  "en": "— Decoding Base64, Base32 & Hex"
 },
 "k0186": {
  "id": "Decoding",
  "en": "Decoding"
 },
 "k0187": {
  "id": "<code>base64 -d</code> / <code>base32 -d</code>: Mendekode data tersandi Base64/Base32 kembali ke bentuk teks atau file biner aslinya.",
  "en": "<code>base64 -d</code> / <code>base32 -d</code>: Decode Base64/Base32-encoded data back to its original text or binary file form."
 },
 "k0188": {
  "id": "<code>xxd -r -p</code>: Melakukan <em>reverse</em> (<code>-r</code>) dari format <em>plain hex dump</em> (<code>-p</code>) menjadi byte/teks asli.",
  "en": "<code>xxd -r -p</code>: Perform a <em>reverse</em> (<code>-r</code>) of the <em>plain hex dump</em> format (<code>-p</code>) into the original bytes/text."
 },
 "k0189": {
  "id": "Format lain yang sering muncul berdampingan: <code>base32 -d</code> untuk Base32, <code>basenc --base32 -d</code> pada sistem yang tidak punya <code>base32</code> tersendiri, serta decoder Base58/Base85 biasanya ditangani lewat skrip <code>python3</code> singkat.",
  "en": "Other formats that often appear alongside: <code>base32 -d</code> for Base32, <code>basenc --base32 -d</code> on systems that do not have a standalone <code>base32</code>, and Base58/Base85 decoders, usually handled via a short <code>python3</code> script."
 },
 "k0190": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Menemukan blok teks panjang berakhiran <code>=</code> (Base64/32) atau deretan string heksadesimal panjang seperti pada bilah bawah gambar <em>Flag in Flame</em>.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> You find a long text block ending in <code>=</code> (Base64/32) or a long hexadecimal string sequence, such as on the bottom bar of the <em>Flag in Flame</em> image.</div>"
 },
 "k0191": {
  "id": "Membersihkan spasi/baris baru pada string hex lalu mengubahnya menjadi berkas biner dan langsung mengecek formatnya.",
  "en": "Clean spaces/newlines from the hex string, then convert it into a binary file and immediately check its format."
 },
 "k0192": {
  "id": "<code>tesseract</code>",
  "en": "<code>tesseract</code>"
 },
 "k0193": {
  "id": "— Ekstraksi Teks dari Gambar (OCR)",
  "en": "— Text Extraction from Images (OCR)"
 },
 "k0194": {
  "id": "Optical OCR",
  "en": "Optical OCR"
 },
 "k0195": {
  "id": "<code>tesseract</code>: Mesin <em>Optical Character Recognition</em> (OCR) untuk membaca tulisan yang tercetak di dalam gambar.",
  "en": "<code>tesseract</code>: An <em>Optical Character Recognition</em> (OCR) engine for reading text printed in an image."
 },
 "k0196": {
  "id": "<code>stdout</code>: Mencetak hasil pembacaan langsung ke terminal tanpa membuat file <code>.txt</code> baru.",
  "en": "<code>stdout</code>: Print the reading result directly to the terminal without creating a new <code>.txt</code> file."
 },
 "k0197": {
  "id": "<code>--psm 6</code> / <code>--psm 7</code>: Mengatur mode segmentasi halaman (<code>6</code> untuk blok teks seragam, <code>7</code> untuk satu baris teks tunggal).",
  "en": "<code>--psm 6</code> / <code>--psm 7</code>: Set the page segmentation mode (<code>6</code> for a uniform text block, <code>7</code> for a single line of text)."
 },
 "k0198": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Flag atau string hex/Base64 sangat panjang ditulis sebagai grafik piksel di dalam gambar (seperti bilah hex di bagian bawah gambar) sehingga rawan salah ketik jika dibaca manual.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> The flag or a very long hex/Base64 string is written as pixel graphics in the image (such as the hex bar at the bottom of the image), making it prone to typos if read manually.</div>"
 },
 "k0199": {
  "id": "Memotong 8% bagian paling bawah gambar, membalik kontras warnanya, dan langsung membaca teksnya dengan OCR.",
  "en": "Crop the bottommost 8% of the image, invert its color contrast, and immediately read its text with OCR."
 },
 "k0200": {
  "id": "<code>python3 (One-Liner)</code>",
  "en": "<code>python3 (One-Liner)</code>"
 },
 "k0201": {
  "id": "— Decoder Biner, ROT13 & Bitwise XOR",
  "en": "— Binary, ROT13 & Bitwise XOR Decoder"
 },
 "k0202": {
  "id": "Swiss Army Knife",
  "en": "Swiss Army Knife"
 },
 "k0203": {
  "id": "<code>python3 -c '...'</code>: Mengeksekusi logika kriptografi atau konversi bit secara instan di terminal.",
  "en": "<code>python3 -c '...'</code>: Execute cryptographic logic or bit conversion instantly in the terminal."
 },
 "k0204": {
  "id": "<code>x ^ y</code>: Operasi <em>Bitwise XOR</em> antar dua string atau brute-force kunci XOR 1-byte (<code>range(256)</code>).",
  "en": "<code>x ^ y</code>: <em>Bitwise XOR</em> operation between two strings, or brute-forcing a 1-byte XOR key (<code>range(256)</code>)."
 },
 "k0205": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> File berisi teks biner <code>0</code> dan <code>1</code> (seperti <code>digits.bin</code>), sandi ROT13, atau payload yang disamarkan dengan operasi XOR (seperti pada <em>Very very very Hidden</em>).</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> The file contains binary text <code>0</code> and <code>1</code> (such as <code>digits.bin</code>), a ROT13 cipher, or a payload disguised with an XOR operation (such as in <em>Very very very Hidden</em>).</div>"
 },
 "k0206": {
  "id": "Mengubah deretan teks karakter <code>0</code> dan <code>1</code> menjadi file biner asli (JPEG/PNG) dalam satu baris perintah.",
  "en": "Convert a sequence of text characters <code>0</code> and <code>1</code> into the original binary file (JPEG/PNG) in one command line."
 },
 "k0207": {
  "id": "<code>xortool</code>",
  "en": "<code>xortool</code>"
 },
 "k0208": {
  "id": "— Mencari Kunci XOR yang Tidak Diketahui",
  "en": "— Finding an Unknown XOR Key"
 },
 "k0209": {
  "id": "XOR Cracking",
  "en": "XOR Cracking"
 },
 "k0210": {
  "id": "<code>xortool</code>: Menebak panjang kunci XOR berulang dengan menganalisis byte yang paling sering muncul, berasumsi plaintext asli mengandung banyak byte <code>0x00</code> atau spasi.",
  "en": "<code>xortool</code>: Guesses the repeating XOR key length by analyzing the most frequently occurring byte, assuming the original plaintext contains many <code>0x00</code> bytes or spaces."
 },
 "k0211": {
  "id": "<code>-l 6</code>: Memaksa pencarian hanya pada panjang kunci 6 byte; kosongkan agar otomatis mencoba 1 sampai 32.",
  "en": "<code>-l 6</code>: Forces the search to only a 6-byte key length; leave it empty to automatically try 1 to 32."
 },
 "k0212": {
  "id": "<code>-c 20</code>: Memberi tahu bahwa karakter paling umum pada plaintext asli adalah byte <code>0x20</code> (spasi), sehingga kalkulasi kunci menjadi lebih akurat.",
  "en": "<code>-c 20</code>: Indicates that the most common character in the original plaintext is the byte <code>0x20</code> (space), so the key calculation becomes more accurate."
 },
 "k0213": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Berkas biner hasil ekstraksi tidak cocok dengan tipe apa pun menurut <code>file</code>, tetapi entropy-nya sedang (bukan terenkripsi penuh) — ciri khas data yang disamarkan dengan satu kunci XOR berulang.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> The extracted binary file does not match any type according to <code>file</code>, but its entropy is moderate (not fully encrypted) — the hallmark of data disguised with a single repeating XOR key.</div>"
 },
 "k0214": {
  "id": "Mencari posisi dan kunci XOR dengan mengasumsikan hasil akhirnya pasti memuat potongan teks \"flag{\" yang sudah diketahui sebelumnya (known-plaintext attack).",
  "en": "Find the XOR position and key by assuming the final result must contain the previously known text fragment \"flag{\" (known-plaintext attack)."
 },
 "k0215": {
  "id": "Tahap 03",
  "en": "Stage 03"
 },
 "k0216": {
  "id": "Steganografi (Gambar, Lapisan Piksel & Audio)",
  "en": "Steganography (Images, Pixel Layers & Audio)"
 },
 "k0217": {
  "id": "Mendeteksi dan mengekstrak pesan, skrip, maupun file yang disisipkan di balik bit piksel warna (LSB/MSB), koefisien JPEG, maupun frekuensi spektrum suara.",
  "en": "Detect and extract messages, scripts, and files embedded behind color pixel bits (LSB/MSB), JPEG coefficients, and sound spectrum frequencies."
 },
 "k0218": {
  "id": "<code>zsteg</code>",
  "en": "<code>zsteg</code>"
 },
 "k0219": {
  "id": "— Deteksi LSB/MSB Otomatis (PNG & BMP)",
  "en": "— Automatic LSB/MSB Detection (PNG & BMP)"
 },
 "k0220": {
  "id": "Image Stego",
  "en": "Image Stego"
 },
 "k0221": {
  "id": "<code>-a</code> (<em>all</em>): Menguji seluruh kombinasi bit (LSB/MSB), urutan kanal (RGB/BGR/RGBA), dan arah pemindaian piksel.",
  "en": "<code>-a</code> (<em>all</em>): Tests all bit combinations (LSB/MSB), channel orders (RGB/BGR/RGBA), and pixel scan directions."
 },
 "k0222": {
  "id": "<code>-E \"...\"</code> (<em>extract</em>): Mengekstrak payload mentah dari kanal spesifik yang terdeteksi ke dalam file baru.",
  "en": "<code>-E \"...\"</code> (<em>extract</em>): Extracts the raw payload from a specific detected channel into a new file."
 },
 "k0223": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Berkas berformat <code>.png</code> atau <code>.bmp</code> dengan kata kunci <em>\"pixels\"</em>, <em>\"bits\"</em>, <em>\"invisible\"</em>, atau <em>\"LSB\"</em>.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> The file is in <code>.png</code> or <code>.bmp</code> format with keywords <em>\"pixels\"</em>, <em>\"bits\"</em>, <em>\"invisible\"</em>, or <em>\"LSB\"</em>.</div>"
 },
 "k0224": {
  "id": "Menyaring hasil ratusan kombinasi bit agar hanya menampilkan temuan yang bermakna.",
  "en": "Filter the results of hundreds of bit combinations so only meaningful findings are displayed."
 },
 "k0225": {
  "id": "<code>convert (ImageMagick)</code>",
  "en": "<code>convert (ImageMagick)</code>"
 },
 "k0226": {
  "id": "— Konversi Lossless & Pisah Kanal Warna",
  "en": "— Lossless Conversion & Color Channel Separation"
 },
 "k0227": {
  "id": "Bit-Plane Fix",
  "en": "Bit-Plane Fix"
 },
 "k0228": {
  "id": "<code>convert output.bmp output.png</code>: Mengatasi galat <code>dib_hdr_size 124 unsupported</code> pada <code>zsteg</code> dengan mengonversi BMP Windows V5 menjadi PNG secara <em>lossless</em>.",
  "en": "<code>convert output.bmp output.png</code>: Fixes the <code>dib_hdr_size 124 unsupported</code> error in <code>zsteg</code> by converting a Windows V5 BMP to PNG <em>losslessly</em>."
 },
 "k0229": {
  "id": "<code>-separate</code>: Memisahkan gambar menjadi lapisan kanal Merah (<code>0</code>), Hijau (<code>1</code>), dan Biru (<code>2</code>) untuk inspeksi visual pengganti Stegsolve.",
  "en": "<code>-separate</code>: Separates the image into Red (<code>0</code>), Green (<code>1</code>), and Blue (<code>2</code>) channel layers for visual inspection as a Stegsolve replacement."
 },
 "k0230": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> <code>zsteg</code> mengalami crash saat membaca file <code>.bmp</code> modern, atau saat ingin melihat tulisan tersembunyi pada satu kanal warna tertentu.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> <code>zsteg</code> crashes when reading a modern <code>.bmp</code> file, or when you want to see hidden text in a specific color channel.</div>"
 },
 "k0231": {
  "id": "Mengekstrak lapisan warna merah dengan ambang kontras tinggi untuk memunculkan teks tersembunyi.",
  "en": "Extract the red color layer with a high contrast threshold to reveal hidden text."
 },
 "k0232": {
  "id": "<code>steghide &amp; stegseek</code>",
  "en": "<code>steghide &amp; stegseek</code>"
 },
 "k0233": {
  "id": "— Ekstraksi & Cracking Stego JPEG/WAV",
  "en": "— JPEG/WAV Stego Extraction & Cracking"
 },
 "k0234": {
  "id": "Brute-Force",
  "en": "Brute-Force"
 },
 "k0235": {
  "id": "<code>extract -sf foto.jpg -p \"\"</code>: Mencoba mengekstrak payload dari JPEG/BMP/WAV menggunakan kata sandi kosong (<code>\"\"</code>).",
  "en": "<code>extract -sf foto.jpg -p \"\"</code>: Tries to extract a payload from JPEG/BMP/WAV using an empty password (<code>\"\"</code>)."
 },
 "k0236": {
  "id": "<code>stegseek --crack</code>: Memecahkan kata sandi <code>steghide</code> dengan kecepatan jutaan password per detik menggunakan <code>rockyou.txt</code>.",
  "en": "<code>stegseek --crack</code>: Cracks the <code>steghide</code> password at a speed of millions of passwords per second using <code>rockyou.txt</code>."
 },
 "k0237": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Soal menggunakan gambar <code>.jpg</code> atau audio <code>.wav</code>, terutama jika ada petunjuk kata sandi di log/metadata atau membutuhkan brute-force wordlist.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> The challenge uses a <code>.jpg</code> image or <code>.wav</code> audio, especially if there is a password hint in the log/metadata or it requires wordlist brute-forcing.</div>"
 },
 "k0238": {
  "id": "Memeriksa apakah berkas media mengandung payload <code>steghide</code> tanpa perlu wordlist.",
  "en": "Check whether a media file contains a <code>steghide</code> payload without needing a wordlist."
 },
 "k0239": {
  "id": "<code>outguess</code>",
  "en": "<code>outguess</code>"
 },
 "k0240": {
  "id": "— Ekstraksi Steganografi DCT JPEG",
  "en": "— JPEG DCT Steganography Extraction"
 },
 "k0241": {
  "id": "JPEG DCT",
  "en": "JPEG DCT"
 },
 "k0242": {
  "id": "<code>-r</code> (<em>retrieve</em>): Mengambil kembali pesan yang disisipkan pada koefisien <em>Discrete Cosine Transform</em> (DCT) JPEG.",
  "en": "<code>-r</code> (<em>retrieve</em>): Retrieves the message embedded in the JPEG <em>Discrete Cosine Transform</em> (DCT) coefficients."
 },
 "k0243": {
  "id": "<code>-k \"...\"</code>: Menentukan kunci dekripsi (hilangkan flag <code>-k</code> jika diekstrak tanpa kunci).",
  "en": "<code>-k \"...\"</code>: Specifies the decryption key (omit the <code>-k</code> flag if extracting without a key)."
 },
 "k0244": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Gambar <code>.jpg</code> tidak menghasilkan apa-apa di <code>exiftool</code> maupun <code>steghide</code>, atau deskripsi soal menyebut kata <em>\"guess\"</em>.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> A <code>.jpg</code> image yields nothing in either <code>exiftool</code> or <code>steghide</code>, or the challenge description mentions the word <em>\"guess\"</em>.</div>"
 },
 "k0245": {
  "id": "Mengekstrak output langsung ke stdout dan menyaring string teks terbaca.",
  "en": "Extracts output directly to stdout and filters for readable text strings."
 },
 "k0246": {
  "id": "<code>python3 (PIL / PSImage)</code>",
  "en": "<code>python3 (PIL / PSImage)</code>"
 },
 "k0247": {
  "id": "— Ekstraktor 4-Bit Nibble (Blue & Green)",
  "en": "— 4-Bit Nibble Extractor (Blue & Green)"
 },
 "k0248": {
  "id": "Advanced Stego",
  "en": "Advanced Stego"
 },
 "k0249": {
  "id": "<code>((b &amp; 15) &lt;&lt; 4) | (g &amp; 15)</code>: Mengambil 4 bit terbawah kanal Biru sebagai <em>upper nibble</em> dan 4 bit terbawah kanal Hijau sebagai <em>lower nibble</em> (ciri khas tool <strong>Invoke-PSImage</strong>).",
  "en": "<code>((b &amp; 15) &lt;&lt; 4) | (g &amp; 15)</code>: Takes the lowest 4 bits of the Blue channel as the <em>upper nibble</em> and the lowest 4 bits of the Green channel as the <em>lower nibble</em> (the hallmark of the <strong>Invoke-PSImage</strong> tool)."
 },
 "k0250": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Gambar PNG memiliki selisih nilai piksel maksimal <code>15</code> (4-bit) dibanding gambar asli, atau ditemukan petunjuk <code>powershell</code> pada PCAP/log (seperti soal <em>Very very very Hidden</em>).</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> A PNG image has a maximum pixel value difference of <code>15</code> (4-bit) compared with the original image, or a <code>powershell</code> clue is found in a PCAP/log (as in the <em>Very very very Hidden</em> challenge).</div>"
 },
 "k0251": {
  "id": "Langsung memeriksa variabel dan operasi XOR di dalam skrip PowerShell yang berhasil diekstrak dari piksel gambar.",
  "en": "Directly inspect the variables and XOR operations inside the PowerShell script successfully extracted from the image pixels."
 },
 "k0252": {
  "id": "<code>sox &amp; zbarimg</code>",
  "en": "<code>sox &amp; zbarimg</code>"
 },
 "k0253": {
  "id": "— Spektrogram Audio & Pembaca QR Code",
  "en": "— Audio Spectrogram & QR Code Reader"
 },
 "k0254": {
  "id": "Audio & QR",
  "en": "Audio & QR"
 },
 "k0255": {
  "id": "<code>sox ... -n spectrogram</code>: Merender gelombang frekuensi audio ke gambar PNG sehingga tulisan flag yang digambar di frekuensi tinggi terlihat jelas.",
  "en": "<code>sox ... -n spectrogram</code>: Renders the audio frequency waveform into a PNG image so that flag text drawn at high frequencies becomes clearly visible."
 },
 "k0256": {
  "id": "<code>zbarimg -q --raw</code>: Memindai dan mencetak isi QR Code atau Barcode mentah langsung di terminal.",
  "en": "<code>zbarimg -q --raw</code>: Scans and prints the raw contents of a QR Code or Barcode directly in the terminal."
 },
 "k0257": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Berkas audio terdengar berdesis/beep aneh di nada tinggi, atau hasil pemisahan kanal gambar menghasilkan QR Code (termasuk yang warnanya terbalik).</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> An audio file sounds like strange hissing/beeping at high pitches, or splitting the image channels produces a QR Code (including one with inverted colors).</div>"
 },
 "k0258": {
  "id": "Membuat spektrogram khusus kanal audio kiri (<code>remix 1</code>) dan membaca QR Code yang warnanya dinegasikan.",
  "en": "Create a spectrogram of just the left audio channel (<code>remix 1</code>) and read a color-negated QR Code."
 },
 "k0259": {
  "id": "<code>ffmpeg / ffprobe</code>",
  "en": "<code>ffmpeg / ffprobe</code>"
 },
 "k0260": {
  "id": "— Bedah Frame Video & Audio Tersembunyi",
  "en": "— Video Frame Dissection & Hidden Audio"
 },
 "k0261": {
  "id": "Video Forensics",
  "en": "Video Forensics"
 },
 "k0262": {
  "id": "<code>ffmpeg</code>: Mengekstrak setiap frame video menjadi gambar diam agar dapat dipindai satu per satu dengan <code>zsteg</code>/<code>strings</code>, atau diperiksa manual mencari QR Code maupun teks sekilas.",
  "en": "<code>ffmpeg</code>: Extracts every video frame as a still image so each can be scanned one by one with <code>zsteg</code>/<code>strings</code>, or checked manually for a QR Code or fleeting text."
 },
 "k0263": {
  "id": "<code>-vf fps=1</code>: Mengambil satu frame setiap satu detik durasi video; perbesar angkanya (misalnya <code>fps=10</code>) untuk sampling yang lebih rapat.",
  "en": "<code>-vf fps=1</code>: Takes one frame for every second of video duration; increase the number (for example <code>fps=10</code>) for denser sampling."
 },
 "k0264": {
  "id": "<code>ffprobe -show_streams -show_format video.mp4</code>: Menampilkan metadata lengkap berupa codec, durasi, serta stream tersembunyi atau subtitle sebelum ekstraksi dimulai.",
  "en": "<code>ffprobe -show_streams -show_format video.mp4</code>: Shows complete metadata including codecs, duration, and hidden streams or subtitles before extraction begins."
 },
 "k0265": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Soal memberikan berkas video (<code>.mp4</code>, <code>.mkv</code>, <code>.avi</code>) — flag sering disembunyikan pada satu frame spesifik, pada track audio kedua, atau pada metadata container itu sendiri.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> The challenge provides a video file (<code>.mp4</code>, <code>.mkv</code>, <code>.avi</code>) — the flag is often hidden in one specific frame, in a second audio track, or in the container metadata itself.</div>"
 },
 "k0266": {
  "id": "Mengekstrak seluruh frame lalu langsung memindai setiap gambar untuk mencari QR Code yang mungkin hanya muncul sekilas.",
  "en": "Extract all frames, then immediately scan every image for a QR Code that may only appear briefly."
 },
 "k0267": {
  "id": "<code>stegolsb (wavsteg)</code>",
  "en": "<code>stegolsb (wavsteg)</code>"
 },
 "k0268": {
  "id": "— LSB Steganografi pada Audio WAV",
  "en": "— LSB Steganography in WAV Audio"
 },
 "k0269": {
  "id": "Audio Stego",
  "en": "Audio Stego"
 },
 "k0270": {
  "id": "<code>stegolsb</code>: Tool Python untuk membaca atau menulis data pada bit paling tidak signifikan (LSB) tiap sampel audio WAV, cara kerjanya mirip <code>zsteg</code> namun khusus audio.",
  "en": "<code>stegolsb</code>: A Python tool for reading or writing data in the least significant bit (LSB) of each WAV audio sample; it works much like <code>zsteg</code> but specifically for audio."
 },
 "k0271": {
  "id": "<code>wavsteg -r</code>: Mode <em>reveal</em> alias ekstraksi, kebalikan dari mode <code>-h</code> (hide) untuk menyembunyikan data.",
  "en": "<code>wavsteg -r</code>: <em>Reveal</em> (extraction) mode, the opposite of <code>-h</code> (hide) mode for concealing data."
 },
 "k0272": {
  "id": "<code>-n 1</code>: Jumlah bit LSB yang dibaca dari setiap sampel; coba naikkan bertahap ke 2, 3, atau 4 jika hasil pertama berupa data sampah.",
  "en": "<code>-n 1</code>: The number of LSBs read from each sample; try increasing it gradually to 2, 3, or 4 if the first result is garbage data."
 },
 "k0273": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Berkas audio berformat <code>.wav</code> saja — bukan <code>.mp3</code>, karena kompresi lossy pada MP3 merusak data LSB — yang berukuran tidak wajar besar untuk durasinya, atau soal secara eksplisit menyebut \"dengarkan baik-baik\".</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> An audio file in <code>.wav</code> format only — not <code>.mp3</code>, because lossy MP3 compression destroys LSB data — that is unnaturally large for its duration, or the challenge explicitly says \"listen carefully\".</div>"
 },
 "k0274": {
  "id": "Mengekstrak 2-bit LSB dari setiap sampel lalu langsung memeriksa apakah hasilnya berupa berkas lain atau teks flag.",
  "en": "Extract 2-bit LSBs from every sample, then immediately check whether the result is another file or flag text."
 },
 "k0275": {
  "id": "Tahap 04",
  "en": "Stage 04"
 },
 "k0276": {
  "id": "File Carving, Ekstraksi Berkas Tertanam & Perbaikan Arsip",
  "en": "File Carving, Embedded File Extraction & Archive Repair"
 },
 "k0277": {
  "id": "Memisahkan berkas yang digabungkan menjadi satu file, memulihkan data terhapus dari raw image, serta menangani arsip kompresi berlapis atau rusak.",
  "en": "Separate files concatenated into a single file, recover deleted data from a raw image, and handle layered or damaged compression archives."
 },
 "k0278": {
  "id": "<code>binwalk</code>",
  "en": "<code>binwalk</code>"
 },
 "k0279": {
  "id": "— Pemindaian & Ekstraksi File Tertanam",
  "en": "— Embedded File Scanning & Extraction"
 },
 "k0280": {
  "id": "Carving Utama",
  "en": "Primary Carving"
 },
 "k0281": {
  "id": "<code>-e</code> (<em>extract</em>): Mengekstrak otomatis semua signature berkas yang dikenali ke folder <code>_namafile.extracted/</code>.",
  "en": "<code>-e</code> (<em>extract</em>): Automatically extracts all recognized file signatures into the <code>_namafile.extracted/</code> folder."
 },
 "k0282": {
  "id": "<code>--dd=\".*\"</code>: Memaksa carving seluruh jenis signature yang ditemukan di dalam berkas.",
  "en": "<code>--dd=\".*\"</code>: Forces carving of every signature type found inside the file."
 },
 "k0283": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Ukuran berkas gambar/audio jauh lebih besar dari wajarnya, atau sebagai pengecekan wajib pada setiap file media.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> An image/audio file is far larger than it should be, or as a mandatory check on every media file.</div>"
 },
 "k0284": {
  "id": "Menyaring blok kompresi Zlib bawaan PNG agar hanya signature file tambahan yang terlihat.",
  "en": "Filter out PNG's built-in Zlib compression blocks so only additional file signatures are visible."
 },
 "k0285": {
  "id": "<code>foremost / scalpel</code>",
  "en": "<code>foremost / scalpel</code>"
 },
 "k0286": {
  "id": "— Carving Berbasis Header & Footer",
  "en": "— Header & Footer-Based Carving"
 },
 "k0287": {
  "id": "Deep Carving",
  "en": "Deep Carving"
 },
 "k0288": {
  "id": "<code>-i</code>: Berkas input yang akan dipindai.",
  "en": "<code>-i</code>: The input file to scan."
 },
 "k0289": {
  "id": "<code>-o</code>: Folder output yang otomatis memilah hasil carving berdasarkan ekstensi (<code>png/</code>, <code>zip/</code>, <code>pdf/</code>, dan laporan <code>audit.txt</code>).",
  "en": "<code>-o</code>: The output folder, which automatically sorts carving results by extension (<code>png/</code>, <code>zip/</code>, <code>pdf/</code>, and an <code>audit.txt</code> report)."
 },
 "k0290": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> <code>binwalk</code> gagal mengekstrak berkas secara bersih, atau saat memulihkan banyak file dari <em>raw disk image</em> / <em>memory dump</em>.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> <code>binwalk</code> fails to extract a file cleanly, or when recovering many files from a <em>raw disk image</em> / <em>memory dump</em>.</div>"
 },
 "k0291": {
  "id": "Menjalankan pemulihan file dan langsung mencetak ringkasan file apa saja yang ditemukan.",
  "en": "Run file recovery and immediately print a summary of which files were found."
 },
 "k0292": {
  "id": "<code>dd (Offset Slicing)</code>",
  "en": "<code>dd (Offset Slicing)</code>"
 },
 "k0293": {
  "id": "— Pemotongan File Manual via Offset",
  "en": "— Manual File Cutting via Offset"
 },
 "k0294": {
  "id": "Precision Cut",
  "en": "Precision Cut"
 },
 "k0295": {
  "id": "<code>bs=1</code>: Mengatur ukuran blok ke 1 byte agar angka <code>skip</code> sama persis dengan offset desimal dari <code>binwalk</code>.",
  "en": "<code>bs=1</code>: Sets the block size to 1 byte so the <code>skip</code> value exactly matches the decimal offset from <code>binwalk</code>."
 },
 "k0296": {
  "id": "<code>skip=45820</code>: Melewati 45.820 byte pertama dan menyalin sisanya menjadi file baru.",
  "en": "<code>skip=45820</code>: Skips the first 45,820 bytes and copies the remainder into a new file."
 },
 "k0297": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> <code>binwalk</code> menunjukkan adanya arsip di offset tertentu tetapi gagal mengekstraknya karena nama/struktur arsip dimodifikasi.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> <code>binwalk</code> shows an archive at a specific offset but fails to extract it because the archive name/structure has been modified.</div>"
 },
 "k0298": {
  "id": "Otomatis mengambil offset desimal ZIP dari <code>binwalk</code> dan memotongnya ke file <code>extracted.zip</code>.",
  "en": "Automatically take the ZIP's decimal offset from <code>binwalk</code> and cut it out into the file <code>extracted.zip</code>."
 },
 "k0299": {
  "id": "<code>7z / gunzip / zip -FF</code>",
  "en": "<code>7z / gunzip / zip -FF</code>"
 },
 "k0300": {
  "id": "— Ekstraksi Paksa & Perbaikan Arsip",
  "en": "— Forced Extraction & Archive Repair"
 },
 "k0301": {
  "id": "Archive Recovery",
  "en": "Archive Recovery"
 },
 "k0302": {
  "id": "<code>7z x ... -ofolder/</code>: Jauh lebih toleran daripada <code>unzip</code> saat menghadapi struktur arsip yang terpotong sebagian.",
  "en": "<code>7z x ... -ofolder/</code>: Far more tolerant than <code>unzip</code> when dealing with partially truncated archive structures."
 },
 "k0303": {
  "id": "<code>zip -FF</code> (<em>fix-fix</em>): Membangun ulang <em>Central Directory</em> arsip ZIP yang rusak.",
  "en": "<code>zip -FF</code> (<em>fix-fix</em>): Rebuilds the <em>Central Directory</em> of a damaged ZIP archive."
 },
 "k0304": {
  "id": "<code>gunzip -k</code> (<em>keep</em>): Mendekompresi <code>.gz</code> tanpa menghapus file terkompresi aslinya.",
  "en": "<code>gunzip -k</code> (<em>keep</em>): Decompresses a <code>.gz</code> file without deleting the original compressed file."
 },
 "k0305": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Muncul galat <code>End-of-central-directory signature not found</code> saat menjalankan <code>unzip</code>, atau saat mendekompresi file <code>.img.gz</code> / <code>.tar.xz</code>.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> The error <code>End-of-central-directory signature not found</code> appears when running <code>unzip</code>, or when decompressing a <code>.img.gz</code> / <code>.tar.xz</code> file.</div>"
 },
 "k0306": {
  "id": "Mengintip daftar isi arsip (<code>l</code>) tanpa mengekstrak seluruh file raksasa di dalamnya.",
  "en": "Peek at the archive's table of contents (<code>l</code>) without extracting all the huge files inside it."
 },
 "k0307": {
  "id": "<code>bulk_extractor</code>",
  "en": "<code>bulk_extractor</code>"
 },
 "k0308": {
  "id": "— Pemulihan Cepat Semua Jenis Data",
  "en": "— Fast Recovery of All Data Types"
 },
 "k0309": {
  "id": "Mass Carving",
  "en": "Mass Carving"
 },
 "k0310": {
  "id": "<code>bulk_extractor</code>: Memindai berkas mentah apa pun — disk image, memory dump, atau file gabungan — mencari pola data bernilai forensik secara paralel, seperti alamat email, URL, nomor kartu, dan domain, tanpa perlu memahami struktur filesystem-nya.",
  "en": "<code>bulk_extractor</code>: Scans any raw file — a disk image, memory dump, or concatenated file — for forensically valuable data patterns in parallel, such as email addresses, URLs, card numbers, and domains, without needing to understand its filesystem structure."
 },
 "k0311": {
  "id": "<code>-o hasil_bulk/</code>: Folder output tempat seluruh laporan (<code>email.txt</code>, <code>url.txt</code>, <code>domain.txt</code>, dan lainnya) disimpan.",
  "en": "<code>-o hasil_bulk/</code>: The output folder where all reports (<code>email.txt</code>, <code>url.txt</code>, <code>domain.txt</code>, and others) are stored."
 },
 "k0312": {
  "id": "Jauh lebih cepat dibanding <code>foremost</code> pada image berukuran besar karena memproses secara multi-thread dan tidak bergantung pada struktur partisi yang valid.",
  "en": "Far faster than <code>foremost</code> on large images because it processes multi-threaded and does not depend on a valid partition structure."
 },
 "k0313": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Berkas bukti berukuran besar seperti disk image atau memory dump, dan kombinasi <code>binwalk</code> plus <code>foremost</code> sudah dicoba namun belum menemukan petunjuk — gunakan sebagai sapuan menyeluruh tahap akhir.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> The evidence file is large, such as a disk image or memory dump, and the <code>binwalk</code> plus <code>foremost</code> combination has already been tried without finding any clues — use it as a final comprehensive sweep.</div>"
 },
 "k0314": {
  "id": "Menjalankan pemindaian penuh lalu langsung menyaring seluruh laporan hasil ekstraksi mencari kata kunci flag.",
  "en": "Run a full scan, then immediately filter all extraction reports for the flag keyword."
 },
 "k0315": {
  "id": "Tahap 05",
  "en": "Stage 05"
 },
 "k0316": {
  "id": "Arsip Terkunci, Jaringan (PCAP), Disk Image & Memory Dump",
  "en": "Locked Archives, Networking (PCAP), Disk Images & Memory Dumps"
 },
 "k0317": {
  "id": "Teknik forensik tingkat lanjut untuk membobol arsip ber-password, menganalisis tangkapan paket jaringan, membedah partisi disk serta slack space, dan menginvestigasi RAM.",
  "en": "Advanced forensic techniques for cracking password-protected archives, analyzing network packet captures, dissecting disk partitions and slack space, and investigating RAM."
 },
 "k0318": {
  "id": "<code>zip2john / john / fcrackzip</code>",
  "en": "<code>zip2john / john / fcrackzip</code>"
 },
 "k0319": {
  "id": "— Cracking Password Arsip",
  "en": "— Archive Password Cracking"
 },
 "k0320": {
  "id": "Password Crack",
  "en": "Password Crack"
 },
 "k0321": {
  "id": "<code>zip2john</code> (juga tersedia <code>7z2john</code> dan <code>rar2john</code>): Mengekstrak hash enkripsi arsip untuk dipecahkan oleh <em>John the Ripper</em>.",
  "en": "<code>zip2john</code> (also available: <code>7z2john</code> and <code>rar2john</code>): Extracts the archive encryption hash to be cracked by <em>John the Ripper</em>."
 },
 "k0322": {
  "id": "<code>fcrackzip -u -D -p</code>: Melakukan serangan kamus (<code>-D</code>) langsung pada file ZIP dan memvalidasi hasil dengan unzip (<code>-u</code>).",
  "en": "<code>fcrackzip -u -D -p</code>: Performs a dictionary attack (<code>-D</code>) directly on the ZIP file and validates the result with unzip (<code>-u</code>)."
 },
 "k0323": {
  "id": "Keluarga <code>*2john</code> lain yang sepadan: <code>rar2john</code> untuk RAR, <code>pdf2john.pl</code> untuk PDF ber-password, dan <code>ssh2john</code> untuk private key SSH terenkripsi — semuanya menghasilkan hash siap pakai untuk <code>john</code>.",
  "en": "Other equivalent <code>*2john</code> family members: <code>rar2john</code> for RAR, <code>pdf2john.pl</code> for password-protected PDFs, and <code>ssh2john</code> for encrypted SSH private keys — all produce hashes ready for <code>john</code>."
 },
 "k0324": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> File hasil ekstraksi berupa arsip <code>.zip</code>, <code>.7z</code>, atau <code>.rar</code> yang meminta password tanpa petunjuk di dalam soal.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> The extracted file is a <code>.zip</code>, <code>.7z</code>, or <code>.rar</code> archive that asks for a password with no hint in the challenge.</div>"
 },
 "k0325": {
  "id": "Mencetak kata sandi yang sudah berhasil dipecahkan dalam format bersih.",
  "en": "Print the successfully cracked password in a clean format."
 },
 "k0326": {
  "id": "<code>tshark</code>",
  "en": "<code>tshark</code>"
 },
 "k0327": {
  "id": "— Investigasi Lalu Lintas Paket (PCAP)",
  "en": "— Packet Traffic Investigation (PCAP)"
 },
 "k0328": {
  "id": "Network Forensics",
  "en": "Network Forensics"
 },
 "k0329": {
  "id": "<code>-z io,phs</code>: Menampilkan <em>Protocol Hierarchy Statistics</em> untuk melihat protokol apa saja yang ada di PCAP dalam hitungan detik.",
  "en": "<code>-z io,phs</code>: Displays <em>Protocol Hierarchy Statistics</em> to see which protocols are present in the PCAP within seconds."
 },
 "k0330": {
  "id": "<code>--export-objects \"http,folder/\"</code>: Mengekstrak seluruh file yang diunduh lewat HTTP (gambar, dokumen, skrip) ke folder tujuan.",
  "en": "<code>--export-objects \"http,folder/\"</code>: Extracts all files downloaded over HTTP (images, documents, scripts) into the destination folder."
 },
 "k0331": {
  "id": "<code>-Y \"dns\" -T fields -e dns.qry.name</code>: Menampilkan seluruh kueri domain DNS (untuk mendeteksi <em>DNS Exfiltration</em>).",
  "en": "<code>-Y \"dns\" -T fields -e dns.qry.name</code>: Displays all DNS domain queries (to detect <em>DNS Exfiltration</em>)."
 },
 "k0332": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Soal memberikan file <code>.pcap</code> atau <code>.pcapng</code> berisi aktivitas transfer file, login HTTP, atau kueri DNS mencurigakan.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> The challenge provides a <code>.pcap</code> or <code>.pcapng</code> file containing file-transfer activity, HTTP logins, or suspicious DNS queries.</div>"
 },
 "k0333": {
  "id": "Mengelompokkan dan menghitung seluruh kueri DNS unik untuk menemukan subdomain pembawa flag/petunjuk.",
  "en": "Group and count all unique DNS queries to find the subdomain carrying the flag/clue."
 },
 "k0334": {
  "id": "<code>tcpflow</code>",
  "en": "<code>tcpflow</code>"
 },
 "k0335": {
  "id": "— Rekonstruksi Aliran Sesi TCP",
  "en": "— TCP Session Stream Reconstruction"
 },
 "k0336": {
  "id": "TCP Stream",
  "en": "TCP Stream"
 },
 "k0337": {
  "id": "<code>tcpflow</code>: Menggabungkan ulang paket-paket TCP yang terpecah menjadi berkas aliran komunikasi utuh per sesi (mirip fitur <em>Follow TCP Stream</em> di Wireshark).",
  "en": "<code>tcpflow</code>: Reassembles fragmented TCP packets into complete per-session communication stream files (similar to Wireshark's <em>Follow TCP Stream</em> feature)."
 },
 "k0338": {
  "id": "<code>-o aliran_tcp/</code>: Menyimpan setiap aliran komunikasi ke berkas terpisah di dalam folder tujuan.",
  "en": "<code>-o aliran_tcp/</code>: Saves each communication stream to a separate file in the destination folder."
 },
 "k0339": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Data flag dikirim melalui koneksi TCP mentah seperti Netcat, FTP, Telnet, atau protokol chat kustom.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> Flag data is sent over a raw TCP connection such as Netcat, FTP, Telnet, or a custom chat protocol.</div>"
 },
 "k0340": {
  "id": "Merekonstruksi seluruh sesi TCP lalu langsung mencari pola flag di semua file hasil aliran.",
  "en": "Reconstruct all TCP sessions, then immediately search for the flag pattern in all stream output files."
 },
 "k0341": {
  "id": "<code>mmls / fls / icat</code>",
  "en": "<code>mmls / fls / icat</code>"
 },
 "k0342": {
  "id": "— Forensik Disk Image & Slack Space",
  "en": "— Disk Image Forensics & Slack Space"
 },
 "k0343": {
  "id": "The Sleuth Kit",
  "en": "The Sleuth Kit"
 },
 "k0344": {
  "id": "<code>mmls</code>: Menampilkan tabel partisi dan sektor awal (<em>Start Sector</em>) pada berkas <code>.img</code> / <code>.dd</code>.",
  "en": "<code>mmls</code>: Displays the partition table and starting sector (<em>Start Sector</em>) in a <code>.img</code> / <code>.dd</code> file."
 },
 "k0345": {
  "id": "<code>fls -r -d -o 2048</code>: Mendaftar seluruh file secara rekursif (<code>-r</code>) termasuk file yang sudah dihapus (<code>-d</code>) pada partisi dengan offset sektor <code>2048</code>.",
  "en": "<code>fls -r -d -o 2048</code>: Lists all files recursively (<code>-r</code>), including deleted files (<code>-d</code>), on the partition at sector offset <code>2048</code>."
 },
 "k0346": {
  "id": "<code>icat -r</code>: Mengekstrak isi berkas terhapus berdasarkan nomor inode-nya.",
  "en": "<code>icat -r</code>: Extracts the contents of a deleted file by its inode number."
 },
 "k0347": {
  "id": "<code>icat -s</code>: Mengekstrak area <strong>Slack Space</strong> (ruang sisa di akhir sektor blok penyimpanan file, seperti pada soal <em>UnforgottenBits</em>).",
  "en": "<code>icat -s</code>: Extracts the <strong>Slack Space</strong> area (the leftover space at the end of a file's storage block sector, as in the <em>UnforgottenBits</em> challenge)."
 },
 "k0348": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Soal memberikan file <code>.img</code>, <code>.dd</code>, atau <code>.iso</code> dengan petunjuk file terhapus atau data tersembunyi di slack space.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> The challenge provides a <code>.img</code>, <code>.dd</code>, or <code>.iso</code> file with hints of deleted files or data hidden in slack space.</div>"
 },
 "k0349": {
  "id": "Memindai seluruh struktur direktori disk image dan menyaring berkas penting milik pengguna.",
  "en": "Scan the disk image's entire directory structure and filter for important user files."
 },
 "k0350": {
  "id": "<code>losetup + mount</code>",
  "en": "<code>losetup + mount</code>"
 },
 "k0351": {
  "id": "— Mount Disk Image Seperti Flashdisk",
  "en": "— Mount a Disk Image Like a Flash Drive"
 },
 "k0352": {
  "id": "Disk Mounting",
  "en": "Disk Mounting"
 },
 "k0353": {
  "id": "<code>losetup -Pf --show</code>: Menghubungkan berkas disk image ke perangkat loop Linux sekaligus memindai partisi di dalamnya (<code>-P</code>).",
  "en": "<code>losetup -Pf --show</code>: Attaches the disk image file to a Linux loop device while also scanning the partitions inside it (<code>-P</code>)."
 },
 "k0354": {
  "id": "<code>mount -o ro</code>: Memasang partisi dalam mode <em>Read-Only</em> agar integritas bukti forensik tidak berubah.",
  "en": "<code>mount -o ro</code>: Mounts the partition in <em>Read-Only</em> mode so the integrity of the forensic evidence does not change."
 },
 "k0355": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Ingin menjelajahi direktori <code>/home</code>, <code>.bash_history</code>, email, dan log di dalam disk image memakai perintah standar <code>find</code>, <code>ls</code>, dan <code>grep</code>.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> You want to explore the <code>/home</code> directory, <code>.bash_history</code>, email, and logs inside a disk image using standard <code>find</code>, <code>ls</code>, and <code>grep</code> commands.</div>"
 },
 "k0356": {
  "id": "Langsung memetakan seluruh berkas pengguna dan riwayat tersembunyi di dalam partisi yang sudah di-mount.",
  "en": "Immediately map all user files and hidden history inside the mounted partition."
 },
 "k0357": {
  "id": "<code>vol (Volatility 3)</code>",
  "en": "<code>vol (Volatility 3)</code>"
 },
 "k0358": {
  "id": "— Investigasi Memory Dump (RAM)",
  "en": "— Memory Dump (RAM) Investigation"
 },
 "k0359": {
  "id": "Memory Forensics",
  "en": "Memory Forensics"
 },
 "k0360": {
  "id": "<code>windows.pslist</code> / <code>windows.pstree</code>: Menampilkan daftar proses aktif saat RAM diambil.",
  "en": "<code>windows.pslist</code> / <code>windows.pstree</code>: Displays the list of processes active when the RAM was captured."
 },
 "k0361": {
  "id": "<code>windows.cmdline</code>: Menampilkan argumen baris perintah yang dijalankan tiap program (sering memuat path file flag).",
  "en": "<code>windows.cmdline</code>: Displays the command-line arguments executed by each program (often containing the flag file path)."
 },
 "k0362": {
  "id": "<code>windows.filescan</code> &amp; <code>windows.dumpfiles</code>: Mencari objek file di memori dan mengekstraknya kembali ke disk.",
  "en": "<code>windows.filescan</code> &amp; <code>windows.dumpfiles</code>: Searches for file objects in memory and extracts them back to disk."
 },
 "k0363": {
  "id": "<code>windows.hashdump</code> &amp; <code>windows.netscan</code>: Mengekstrak hash password user &amp; koneksi jaringan aktif.",
  "en": "<code>windows.hashdump</code> &amp; <code>windows.netscan</code>: Extracts user password hashes &amp; active network connections."
 },
 "k0364": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Berkas tantangan berukuran ratusan MB hingga beberapa GB (<code>.raw</code>, <code>.vmem</code>, <code>.dmp</code>) dengan skenario sistem yang diretas saat sedang menyala.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> The challenge file is hundreds of MB to several GB in size (<code>.raw</code>, <code>.vmem</code>, <code>.dmp</code>) with a scenario of a system hacked while it was powered on.</div>"
 },
 "k0365": {
  "id": "Memindai seluruh berkas yang terbuka di memori dan menyaring folder pribadi pengguna.",
  "en": "Scanning all open files in memory and filtering the user's personal folders."
 },
 "k0366": {
  "id": "<code>hashid</code>",
  "en": "<code>hashid</code>"
 },
 "k0367": {
  "id": "— Mengenali Jenis Hash Sebelum Cracking",
  "en": "— Identifying the Hash Type Before Cracking"
 },
 "k0368": {
  "id": "Hash ID",
  "en": "Hash ID"
 },
 "k0369": {
  "id": "<code>hashid</code>: Mencocokkan panjang dan pola karakter sebuah string dengan ratusan format hash yang dikenal, seperti MD5, SHA-1, NTLM, dan bcrypt, untuk menebak algoritme yang dipakai.",
  "en": "<code>hashid</code>: Matches the length and character pattern of a string against hundreds of known hash formats, such as MD5, SHA-1, NTLM, and bcrypt, to guess the algorithm used."
 },
 "k0370": {
  "id": "<code>-m</code>: Menampilkan nomor mode <code>hashcat</code> yang sesuai (misalnya <code>-m 0</code> untuk MD5) agar bisa langsung dipakai pada perintah <code>hashcat</code>.",
  "en": "<code>-m</code>: Displays the corresponding <code>hashcat</code> mode number (for example <code>-m 0</code> for MD5) so it can be used directly in a <code>hashcat</code> command."
 },
 "k0371": {
  "id": "Alternatif: <code>hash-identifier</code> adalah versi interaktif lama, dipakai jika <code>hashid</code> belum terpasang.",
  "en": "Alternative: <code>hash-identifier</code> is the old interactive version, used if <code>hashid</code> is not yet installed."
 },
 "k0372": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Soal memberikan string hash mentah tanpa keterangan jenisnya sebelum proses cracking dimulai — mengenali algoritme yang tepat jauh lebih efisien daripada mencoba semua mode secara membabi buta.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> The problem provides a raw hash string with no indication of its type before cracking begins — identifying the correct algorithm is far more efficient than blindly trying every mode.</div>"
 },
 "k0373": {
  "id": "Menebak mode hash lebih dulu lalu langsung mencobanya dengan <code>hashcat</code> memakai wordlist rockyou sebagai alternatif <code>john</code>.",
  "en": "Guessing the hash mode first, then immediately trying it with <code>hashcat</code> using the rockyou wordlist as an alternative to <code>john</code>."
 },
 "k0374": {
  "id": "Tahap 06",
  "en": "Stage 06"
 },
 "k0375": {
  "id": "Forensik Artefak Sistem, Git Repository, Database & Log",
  "en": "System Artifact, Git Repository, Database & Log Forensics"
 },
 "k0376": {
  "id": "Kategori wajib dalam kompetisi CTF modern untuk memulihkan riwayat kode yang dihapus di Git, membedah database SQLite, serta membaca log sistem Windows & Linux.",
  "en": "A mandatory category in modern CTF competitions for recovering deleted code history in Git, dissecting SQLite databases, and reading Windows & Linux system logs."
 },
 "k0377": {
  "id": "<code>git log / fsck</code>",
  "en": "<code>git log / fsck</code>"
 },
 "k0378": {
  "id": "— Pemulihan Commit & Blob Terhapus",
  "en": "— Recovering Deleted Commits & Blobs"
 },
 "k0379": {
  "id": "Git Forensics",
  "en": "Git Forensics"
 },
 "k0380": {
  "id": "<code>git log -p --all</code>: Menampilkan seluruh riwayat perubahan (<em>diff</em>) dari awal hingga akhir di semua branch.",
  "en": "<code>git log -p --all</code>: Displays the entire change history (<em>diff</em>) from start to finish across all branches."
 },
 "k0381": {
  "id": "<code>git fsck --full</code>: Menemukan <em>dangling commits</em> atau <em>dangling blobs</em> yang sudah dihapus dengan <code>git reset</code> namun objeknya masih tersimpan di folder <code>.git</code>.",
  "en": "<code>git fsck --full</code>: Finds <em>dangling commits</em> or <em>dangling blobs</em> that were deleted with <code>git reset</code> but whose objects are still stored in the <code>.git</code> folder."
 },
 "k0382": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Direktori ekstraksi mengandung folder tersembunyi <code>.git/</code> dan pembuat soal menghapus flag pada commit terbaru.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> The extraction directory contains a hidden <code>.git/</code> folder and the problem author deleted the flag in the latest commit.</div>"
 },
 "k0383": {
  "id": "Memindai seluruh baris kode yang pernah ditambahkan atau dihapus di sepanjang sejarah repository Git.",
  "en": "Scanning every line of code ever added or removed throughout the Git repository's history."
 },
 "k0384": {
  "id": "<code>sqlite3</code>",
  "en": "<code>sqlite3</code>"
 },
 "k0385": {
  "id": "— Bedah Database SQLite & Browser",
  "en": "— Dissecting SQLite & Browser Databases"
 },
 "k0386": {
  "id": "Database",
  "en": "Database"
 },
 "k0387": {
  "id": "<code>\".tables\"</code>: Menampilkan daftar seluruh nama tabel di dalam file <code>.db</code> / <code>.sqlite</code>.",
  "en": "<code>\".tables\"</code>: Displays a list of all table names inside a <code>.db</code> / <code>.sqlite</code> file."
 },
 "k0388": {
  "id": "<code>\".dump\"</code>: Mengekspor seluruh struktur tabel dan isi datanya menjadi teks SQL yang mudah dicari.",
  "en": "<code>\".dump\"</code>: Exports the entire table structure and its data contents as easily searchable SQL text."
 },
 "k0389": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Perintah <code>file</code> mendeteksi <code>SQLite 3.x database</code> (sering berasal dari artefak browser Chrome/Firefox <code>History</code> atau <code>Cookies</code>).</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> The <code>file</code> command detects a <code>SQLite 3.x database</code> (often from Chrome/Firefox browser artifacts such as <code>History</code> or <code>Cookies</code>).</div>"
 },
 "k0390": {
  "id": "Mengekstrak seluruh riwayat kunjungan URL dan data tersimpan dari database SQLite.",
  "en": "Extracting the entire URL visit history and stored data from the SQLite database."
 },
 "k0391": {
  "id": "<code>evtx_dump / hivexget</code>",
  "en": "<code>evtx_dump / hivexget</code>"
 },
 "k0392": {
  "id": "— Forensik Log Event & Registry Windows",
  "en": "— Windows Event Log & Registry Forensics"
 },
 "k0393": {
  "id": "Windows Artifacts",
  "en": "Windows Artifacts"
 },
 "k0394": {
  "id": "<code>evtx_dump</code>: Mengonversi berkas biner <em>Windows Event Log</em> (<code>.evtx</code>) menjadi XML yang bisa dibaca manusia.",
  "en": "<code>evtx_dump</code>: Converts a binary <em>Windows Event Log</em> (<code>.evtx</code>) file into human-readable XML."
 },
 "k0395": {
  "id": "<code>hivexget</code>: Membaca kunci dan nilai spesifik dari berkas Windows Registry Hive (<code>NTUSER.DAT</code>, <code>SYSTEM</code>, <code>SAM</code>).",
  "en": "<code>hivexget</code>: Reads specific keys and values from Windows Registry Hive files (<code>NTUSER.DAT</code>, <code>SYSTEM</code>, <code>SAM</code>)."
 },
 "k0396": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Soal memberikan folder artefak Windows seperti <code>System32/winevt/Logs</code> atau file registry pengguna.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> The problem provides a Windows artifact folder such as <code>System32/winevt/Logs</code> or a user registry file.</div>"
 },
 "k0397": {
  "id": "Menyaring Event ID login sukses (<code>4624</code>), pembuatan proses baru (<code>4688</code>), atau perintah PowerShell berbahaya.",
  "en": "Filtering successful login Event IDs (<code>4624</code>), new process creation (<code>4688</code>), or malicious PowerShell commands."
 },
 "k0398": {
  "id": "<code>utmpdump / journalctl</code>",
  "en": "<code>utmpdump / journalctl</code>"
 },
 "k0399": {
  "id": "— Forensik Log Login & Systemd Linux",
  "en": "— Linux Login Log & Systemd Forensics"
 },
 "k0400": {
  "id": "Linux Artifacts",
  "en": "Linux Artifacts"
 },
 "k0401": {
  "id": "<code>utmpdump</code>: Menerjemahkan log biner riwayat login Linux (<code>wtmp</code>, <code>btmp</code>, <code>utmp</code>) menjadi teks terbaca.",
  "en": "<code>utmpdump</code>: Translates binary Linux login history logs (<code>wtmp</code>, <code>btmp</code>, <code>utmp</code>) into readable text."
 },
 "k0402": {
  "id": "<code>journalctl --file=...</code>: Membaca file jurnal systemd biner (<code>.journal</code>) hasil ekstraksi dari disk image Linux.",
  "en": "<code>journalctl --file=...</code>: Reads binary systemd journal files (<code>.journal</code>) extracted from a Linux disk image."
 },
 "k0403": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Soal meminta melacak alamat IP penyerang yang berhasil login SSH atau perintah yang dijalankan layanan systemd.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> The problem asks you to trace the IP address of an attacker who successfully logged in via SSH, or commands run by a systemd service.</div>"
 },
 "k0404": {
  "id": "Menampilkan sesi terminal SSH beserta IP asal penyerang.",
  "en": "Displaying SSH terminal sessions along with the attacker's source IP."
 },
 "k0405": {
  "id": "<code>apktool / jadx</code>",
  "en": "<code>apktool / jadx</code>"
 },
 "k0406": {
  "id": "— Membongkar Berkas APK Android",
  "en": "— Unpacking Android APK Files"
 },
 "k0407": {
  "id": "Android Forensics",
  "en": "Android Forensics"
 },
 "k0408": {
  "id": "<code>apktool d</code>: Mendekompilasi berkas APK, yang sejatinya adalah arsip ZIP, menjadi resource asli dan kode <em>smali</em>, yakni bytecode Dalvik yang terbaca manusia.",
  "en": "<code>apktool d</code>: Decompiles an APK file, which is actually a ZIP archive, into its original resources and <em>smali</em> code, i.e. human-readable Dalvik bytecode."
 },
 "k0409": {
  "id": "<code>jadx -d hasil_jadx/ aplikasi.apk</code>: Alternatif yang mendekompilasi langsung menjadi kode semu mirip Java, umumnya lebih mudah dibaca untuk menelusuri logika penyimpanan flag.",
  "en": "<code>jadx -d hasil_jadx/ aplikasi.apk</code>: An alternative that decompiles directly into Java-like pseudocode, generally easier to read when tracing the flag storage logic."
 },
 "k0410": {
  "id": "<code>unzip -o aplikasi.apk -d raw/</code>: Cara cepat tanpa dekompilasi penuh untuk langsung melihat isi <code>assets/</code> dan <code>res/raw/</code>, tempat berkas tersembunyi sering diselipkan.",
  "en": "<code>unzip -o aplikasi.apk -d raw/</code>: A quick way without full decompilation to directly view the contents of <code>assets/</code> and <code>res/raw/</code>, where hidden files are often tucked away."
 },
 "k0411": {
  "id": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>Kapan dipakai ·</strong> Soal memberikan berkas <code>.apk</code> — flag umumnya tersembunyi di <code>strings.xml</code>, pada konstanta kode <em>smali</em> atau Java, atau sebagai berkas tambahan di dalam folder <code>assets/</code>.</div>",
  "en": "<svg viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" class=\"callout-ic\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2zm0-4h-2V7h2z\"/></svg>\n          <div><strong>When to use ·</strong> The problem provides an <code>.apk</code> file — the flag is generally hidden in <code>strings.xml</code>, in <em>smali</em> or Java code constants, or as an extra file inside the <code>assets/</code> folder.</div>"
 },
 "k0412": {
  "id": "Mendekompilasi seluruh APK lalu langsung menerapkan pola regex flag ke semua berkas hasil dekompilasi sekaligus.",
  "en": "Decompiling the entire APK, then immediately applying the flag regex pattern to all decompiled files at once."
 },
 "k0413": {
  "id": "Panduan Cepat",
  "en": "Quick Guide"
 },
 "k0414": {
  "id": "Panduan Berdasarkan Tipe File",
  "en": "Guide by File Type"
 },
 "k0415": {
  "id": "Tidak yakin harus mulai dari mana? Pilih tipe berkas yang kamu hadapi, lalu ikuti alurnya dari atas ke bawah. Setiap langkah punya command utama <strong>dan</strong> command alternatif untuk dicoba kalau langkah pertama tidak memberi hasil.",
  "en": "Not sure where to start? Choose the file type you are facing, then follow the flow from top to bottom. Each step has a main command <strong>and</strong> an alternative command to try if the first step gives no result."
 },
 "k0416": {
  "id": "PNG",
  "en": "PNG"
 },
 "k0417": {
  "id": "JPEG / JPG",
  "en": "JPEG / JPG"
 },
 "k0418": {
  "id": "GIF",
  "en": "GIF"
 },
 "k0419": {
  "id": "BMP",
  "en": "BMP"
 },
 "k0420": {
  "id": "PDF",
  "en": "PDF"
 },
 "k0421": {
  "id": "TXT / Plaintext",
  "en": "TXT / Plaintext"
 },
 "k0422": {
  "id": "Arsip (ZIP/RAR/7z)",
  "en": "Archive (ZIP/RAR/7z)"
 },
 "k0423": {
  "id": "Audio (WAV/MP3)",
  "en": "Audio (WAV/MP3)"
 },
 "k0424": {
  "id": "Video (MP4/AVI/MKV)",
  "en": "Video (MP4/AVI/MKV)"
 },
 "k0425": {
  "id": "PCAP (Jaringan)",
  "en": "PCAP (Network)"
 },
 "k0426": {
  "id": "Disk Image (.img/.dd/E01)",
  "en": "Disk Image (.img/.dd/E01)"
 },
 "k0427": {
  "id": "Memory Dump (.raw/.mem/.vmem)",
  "en": "Memory Dump (.raw/.mem/.vmem)"
 },
 "k0428": {
  "id": "APK (Android)",
  "en": "APK (Android)"
 },
 "k0429": {
  "id": "Dokumen Office (DOCX/XLSX/PPTX)",
  "en": "Office Documents (DOCX/XLSX/PPTX)"
 },
 "k0430": {
  "id": "Tidak Diketahui / Tanpa Ekstensi",
  "en": "Unknown / No Extension"
 },
 "k0431": {
  "id": "PNG adalah format paling umum dipakai soal steganografi CTF. Selalu asumsikan tiga kemungkinan sekaligus: metadata tersembunyi, berkas lain yang ditempel setelah penanda akhir <code>IEND</code>, atau data yang disisipkan di bit paling tidak signifikan (LSB) tiap piksel.",
  "en": "PNG is the most common format used in CTF steganography problems. Always assume three possibilities at once: hidden metadata, another file appended after the <code>IEND</code> end marker, or data embedded in the least significant bit (LSB) of each pixel."
 },
 "k0432": {
  "id": "JPEG sering dipakai untuk soal <code>steghide</code>/<code>outguess</code> karena kompresi DCT-nya cocok untuk steganografi domain frekuensi, bukan sekadar LSB biasa.",
  "en": "JPEG is often used for <code>steghide</code>/<code>outguess</code> problems because its DCT compression is suited to frequency-domain steganography, not just ordinary LSB."
 },
 "k0433": {
  "id": "Flag pada GIF biasanya tersembunyi di salah satu frame animasi, atau di blok komentar (comment extension) antar-frame.",
  "en": "The flag in a GIF is usually hidden in one of the animation frames, or in a comment block (comment extension) between frames."
 },
 "k0434": {
  "id": "BMP tidak terkompresi sehingga ideal untuk LSB steganografi; header DIB-nya (ukuran, tinggi) juga sering sengaja dimanipulasi.",
  "en": "BMP is uncompressed, making it ideal for LSB steganography; its DIB header (size, height) is also often deliberately manipulated."
 },
 "k0435": {
  "id": "Flag di PDF bisa disembunyikan di balik teks yang tampak tersensor (kotak hitam), di object stream terkompresi zlib, sebagai lampiran berkas, atau di metadata dokumen.",
  "en": "A flag in a PDF can be hidden behind seemingly redacted text (a black box), in a zlib-compressed object stream, as a file attachment, or in the document metadata."
 },
 "k0436": {
  "id": "Soal berbasis teks biasa menyembunyikan flag lewat encoding berlapis (Base64 → Hex → ROT13, dst.), karakter tak terlihat (zero-width), atau pola spasi di akhir baris (whitespace steganography).",
  "en": "Plain text-based problems hide the flag through layered encoding (Base64 → Hex → ROT13, etc.), invisible characters (zero-width), or trailing-space patterns (whitespace steganography)."
 },
 "k0437": {
  "id": "Arsip sering sengaja dikunci password, dikompresi berlapis-lapis, atau dirusak di bagian End Of Central Directory agar tidak bisa langsung diekstrak.",
  "en": "Archives are often deliberately password-locked, compressed in multiple layers, or corrupted in the End Of Central Directory section so they cannot be extracted directly."
 },
 "k0438": {
  "id": "Flag audio biasanya tersembunyi secara visual di spektrogram, di bit LSB tiap sampel (khusus WAV), atau sebagai nada DTMF/kode Morse yang harus didekode.",
  "en": "An audio flag is usually hidden visually in a spectrogram, in the LSB bits of each sample (WAV only), or as DTMF tones/Morse code that must be decoded."
 },
 "k0439": {
  "id": "Flag video biasa tersembunyi di satu frame spesifik, di track audio kedua, atau di metadata container itu sendiri.",
  "en": "A video flag is usually hidden in one specific frame, in a second audio track, or in the container metadata itself."
 },
 "k0440": {
  "id": "Flag jaringan biasanya ada di salah satu objek HTTP yang diunduh, query DNS yang tidak biasa, atau payload mentah di salah satu TCP stream.",
  "en": "A network flag is usually in one of the downloaded HTTP objects, in unusual DNS queries, or in the raw payload of one of the TCP streams."
 },
 "k0441": {
  "id": "Investigasi filesystem untuk menemukan berkas yang sudah dihapus, partisi tersembunyi, atau data di slack space.",
  "en": "Filesystem investigation to find deleted files, hidden partitions, or data in slack space."
 },
 "k0442": {
  "id": "Analisis struktur proses & memori yang sedang berjalan saat dump diambil, memakai framework Volatility 3.",
  "en": "Analysis of the process & memory structures that were running when the dump was taken, using the Volatility 3 framework."
 },
 "k0443": {
  "id": "Flag APK biasanya tersembunyi di resource <code>strings.xml</code>, konstanta kode smali/Java, atau berkas tambahan di folder <code>assets/</code>.",
  "en": "An APK flag is usually hidden in the <code>strings.xml</code> resource, in smali/Java code constants, or in an extra file in the <code>assets/</code> folder."
 },
 "k0444": {
  "id": "Format OOXML modern sejatinya adalah arsip ZIP; makro VBA (format lama .doc/.xls) sering jadi tempat flag atau kode berbahaya disembunyikan.",
  "en": "The modern OOXML format is actually a ZIP archive; VBA macros (the old .doc/.xls formats) are often where a flag or malicious code is hidden."
 },
 "k0445": {
  "id": "Saat perintah <code>file</code> sama sekali tidak mengenali formatnya (hanya tertulis \"data\"), lakukan identifikasi manual secara sistematis sebelum memilih strategi lanjutan.",
  "en": "When the <code>file</code> command does not recognize the format at all (it only says \"data\"), perform systematic manual identification before choosing a further strategy."
 },
 "k0446": {
  "id": "Panduan Penutup",
  "en": "Closing Guide"
 },
 "k0447": {
  "id": "Alur Kerja Standar (Step-by-Step Methodology)",
  "en": "Standard Workflow (Step-by-Step Methodology)"
 },
 "k0448": {
  "id": "Klik setiap tahapan di bawah ini sebagai <em>checklist</em> saat kamu mengerjakan soal CTF Digital Forensics agar investigasi berjalan sistematis dan terhindar dari <em>rabbit hole</em>.",
  "en": "Click each stage below as a <em>checklist</em> when working on CTF Digital Forensics problems so the investigation runs systematically and avoids <em>rabbit holes</em>."
 },
 "k0449": {
  "id": "Tahap",
  "en": "Stage"
 },
 "k0450": {
  "id": "Fokus Investigasi",
  "en": "Investigation Focus"
 },
 "k0451": {
  "id": "Perintah Utama",
  "en": "Main Commands"
 },
 "k0452": {
  "id": "Target Temuan",
  "en": "Target Findings"
 },
 "k0453": {
  "id": "<strong>1. Triage Awal</strong>",
  "en": "<strong>1. Initial Triage</strong>"
 },
 "k0454": {
  "id": "Identitas, Ukuran & Header",
  "en": "Identity, Size & Header"
 },
 "k0455": {
  "id": "<code>ls -lh</code>, <code>file</code>, <code>xxd -l 32</code>",
  "en": "<code>ls -lh</code>, <code>file</code>, <code>xxd -l 32</code>"
 },
 "k0456": {
  "id": "Tipe file asli, ekstensi palsu, atau <em>Magic Bytes</em> rusak.",
  "en": "The actual file type, a fake extension, or damaged <em>Magic Bytes</em>."
 },
 "k0457": {
  "id": "<strong>2. Inspeksi Cepat</strong>",
  "en": "<strong>2. Quick Inspection</strong>"
 },
 "k0458": {
  "id": "Metadata & Teks Mentah",
  "en": "Metadata & Raw Text"
 },
 "k0459": {
  "id": "<code>exiftool</code>, <code>strings | grep</code>",
  "en": "<code>exiftool</code>, <code>strings | grep</code>"
 },
 "k0460": {
  "id": "Komentar tersembunyi, flag plaintext, atau string Base64/Hex.",
  "en": "Hidden comments, a plaintext flag, or Base64/Hex strings."
 },
 "k0461": {
  "id": "<strong>3. Struktur &amp; Carving</strong>",
  "en": "<strong>3. Structure &amp; Carving</strong>"
 },
 "k0462": {
  "id": "Data Tambahan / Tertanam",
  "en": "Additional / Embedded Data"
 },
 "k0463": {
  "id": "<code>binwalk -e</code>, <code>foremost</code>, <code>pngcheck</code>",
  "en": "<code>binwalk -e</code>, <code>foremost</code>, <code>pngcheck</code>"
 },
 "k0464": {
  "id": "Arsip ZIP/file kedua setelah <code>IEND</code>/<code>FF D9</code> atau CRC error.",
  "en": "A ZIP archive/second file after <code>IEND</code>/<code>FF D9</code>, or a CRC error."
 },
 "k0465": {
  "id": "<strong>4. Bedah Kategori</strong>",
  "en": "<strong>4. Category Dissection</strong>"
 },
 "k0466": {
  "id": "Analisis Mendalam Spesifik",
  "en": "Specific In-Depth Analysis"
 },
 "k0467": {
  "id": "<code>zsteg</code>/<code>steghide</code>, <code>tshark</code>, <code>mmls</code>/<code>fls</code>, <code>vol</code>",
  "en": "<code>zsteg</code>/<code>steghide</code>, <code>tshark</code>, <code>mmls</code>/<code>fls</code>, <code>vol</code>"
 },
 "k0468": {
  "id": "Payload steganografi piksel, objek HTTP/DNS, file terhapus, atau proses RAM.",
  "en": "A pixel steganography payload, HTTP/DNS objects, deleted files, or RAM processes."
 },
 "k0469": {
  "id": "<strong>5. Dekripsi Akhir</strong>",
  "en": "<strong>5. Final Decryption</strong>"
 },
 "k0470": {
  "id": "Rekonstruksi & Decoding",
  "en": "Reconstruction & Decoding"
 },
 "k0471": {
  "id": "<code>base64 -d</code>, <code>xxd -r -p</code>, <code>john</code>, <code>python3</code>",
  "en": "<code>base64 -d</code>, <code>xxd -r -p</code>, <code>john</code>, <code>python3</code>"
 },
 "k0472": {
  "id": "Mengubah hasil mentah menjadi format flag akhir yang valid.",
  "en": "Turning the raw result into a valid final flag format."
 },
 "k0473": {
  "id": "<input type=\"checkbox\"/>\n<div>\n<h5>1. Jangan Percaya Ekstensi File</h5>\n<p>Jalankan <code>file</code> dan <code>xxd -l 32</code>. Jika terbaca <code>data</code>, cocokkan 4–8 byte awal dengan tabel <em>Magic Bytes</em> lalu perbaiki memakai <code>printf</code> + <code>dd</code>.</p>\n</div>",
  "en": "<input type=\"checkbox\"/>\n<div>\n<h5>1. Don't Trust the File Extension</h5>\n<p>Run <code>file</code> and <code>xxd -l 32</code>. If it reads <code>data</code>, match the first 4–8 bytes against the <em>Magic Bytes</em> table, then fix it using <code>printf</code> + <code>dd</code>.</p>\n</div>"
 },
 "k0474": {
  "id": "<input type=\"checkbox\"/>\n<div>\n<h5>2. Sapu Bersih Low-Hanging Fruit</h5>\n<p>Jalankan <code>exiftool -a -u</code> dan <code>strings -n 5 | grep -iE \"flag|ctf|pico|academy\"</code> untuk menemukan petunjuk permukaan.</p>\n</div>",
  "en": "<input type=\"checkbox\"/>\n<div>\n<h5>2. Sweep the Low-Hanging Fruit</h5>\n<p>Run <code>exiftool -a -u</code> and <code>strings -n 5 | grep -iE \"flag|ctf|pico|academy\"</code> to find surface-level clues.</p>\n</div>"
 },
 "k0475": {
  "id": "<input type=\"checkbox\"/>\n<div>\n<h5>3. Cek Trailer &amp; Embedded Files</h5>\n<p>Periksa baris akhir dengan <code>xxd | tail</code> dan jalankan <code>binwalk</code> untuk memastikan tidak ada arsip ZIP atau gambar kedua yang menempel.</p>\n</div>",
  "en": "<input type=\"checkbox\"/>\n<div>\n<h5>3. Check the Trailer &amp; Embedded Files</h5>\n<p>Check the final lines with <code>xxd | tail</code> and run <code>binwalk</code> to make sure no ZIP archive or second image is appended.</p>\n</div>"
 },
 "k0476": {
  "id": "<input type=\"checkbox\"/>\n<div>\n<h5>4. Eksekusi Spesifik Media / Bukti</h5>\n<p>PNG/BMP → <code>zsteg -a</code>; JPEG → <code>steghide</code>/<code>stegseek</code>; Audio → <code>sox spectrogram</code>; PCAP → <code>tshark</code>; Disk → <code>mmls/fls/icat</code>; RAM → <code>vol</code>.</p>\n</div>",
  "en": "<input type=\"checkbox\"/>\n<div>\n<h5>4. Media / Evidence-Specific Execution</h5>\n<p>PNG/BMP → <code>zsteg -a</code>; JPEG → <code>steghide</code>/<code>stegseek</code>; Audio → <code>sox spectrogram</code>; PCAP → <code>tshark</code>; Disk → <code>mmls/fls/icat</code>; RAM → <code>vol</code>.</p>\n</div>"
 },
 "k0477": {
  "id": "<input type=\"checkbox\"/>\n<div>\n<h5>5. Dekode Berlapis &amp; Verifikasi</h5>\n<p>Gunakan <code>base64 -d</code>, <code>xxd -r -p</code>, atau skrip satu baris <code>python3</code> (Biner/ROT13/XOR) secara bertahap hingga string flag terbaca utuh.</p>\n</div>",
  "en": "<input type=\"checkbox\"/>\n<div>\n<h5>5. Layered Decoding &amp; Verification</h5>\n<p>Use <code>base64 -d</code>, <code>xxd -r -p</code>, or a one-line <code>python3</code> script (Binary/ROT13/XOR) step by step until the flag string reads in full.</p>\n</div>"
 },
 "footer": {
  "id": "Disusun untuk latihan Capture The Flag kategori Digital Forensics · From L4L_Hackk999 ( Jemo Nedo )",
  "en": "Compiled for Capture The Flag practice in the Digital Forensics category &middot; From L4L_Hackk999 ( Jemo Nedo )"
 },
 "searchHint": {
  "id": "Tekan garis miring atau Control K untuk fokus ke pencarian. Tekan Escape untuk menghapus pencarian.",
  "en": "Press slash or Control K to focus search. Press Escape to clear the search."
 },
 "x0001": {"id": "(tidak ada / data.bin)", "en": "(none / data.bin)"},
 "x0002": {"id": ".apk", "en": ".apk"},
 "x0003": {"id": ".bmp", "en": ".bmp"},
 "x0004": {"id": ".docx, .xlsx, .pptx", "en": ".docx, .xlsx, .pptx"},
 "x0005": {"id": ".gif", "en": ".gif"},
 "x0006": {"id": ".img, .dd, .e01", "en": ".img, .dd, .e01"},
 "x0007": {"id": ".jpg, .jpeg", "en": ".jpg, .jpeg"},
 "x0008": {"id": ".mp4, .avi, .mkv", "en": ".mp4, .avi, .mkv"},
 "x0009": {"id": ".pcap, .pcapng", "en": ".pcap, .pcapng"},
 "x0010": {"id": ".pdf", "en": ".pdf"},
 "x0011": {"id": ".png", "en": ".png"},
 "x0012": {"id": ".raw, .mem, .vmem", "en": ".raw, .mem, .vmem"},
 "x0013": {"id": ".txt", "en": ".txt"},
 "x0014": {"id": ".wav, .mp3", "en": ".wav, .mp3"},
 "x0015": {"id": ".zip, .rar, .7z, .tar.gz", "en": ".zip, .rar, .7z, .tar.gz"},
 "x0016": {"id": "APK sejatinya arsip ZIP; intip dulu strukturnya sebelum memilih tool dekompilasi.", "en": "An APK is really a ZIP archive; peek at its structure first before choosing a decompilation tool."},
 "x0017": {"id": "Alat GUI (Java) untuk menjelajah bit-plane satu per satu secara visual, dipakai di luar terminal bila cara otomatis buntu.", "en": "A GUI tool (Java) for visually exploring bit-planes one by one, used outside the terminal when automated methods hit a dead end."},
 "x0018": {"id": "Algoritma berbeda dari steghide; coba ini kalau steghide/stegseek nihil.", "en": "A different algorithm from steghide; try this if steghide/stegseek come up empty."},
 "x0019": {"id": "Alternatif cepat untuk melihat metadata ringkas tanpa detail stream.", "en": "A quick alternative for viewing concise metadata without stream details."},
 "x0020": {"id": "Alternatif lebih cepat khusus ZIP tanpa perlu John the Ripper.", "en": "A faster alternative specifically for ZIP, without needing John the Ripper."},
 "x0021": {"id": "Alternatif pemecah frame bila ImageMagick tidak tersedia/gagal.", "en": "An alternative frame splitter if ImageMagick is unavailable/fails."},
 "x0022": {"id": "Alternatif tanpa perlu mount: memindai seluruh image mencari email/URL/fragmen berkas sekaligus.", "en": "An alternative that requires no mounting: scan the entire image for emails/URLs/file fragments all at once."},
 "x0023": {"id": "Alternatif untuk melihat isi arsip 7z/rar yang tidak didukung <code>unzip</code>.", "en": "An alternative for viewing the contents of 7z/rar archives not supported by <code>unzip</code>."},
 "x0024": {"id": "Alternatif yang lebih menyeluruh untuk berkas besar, memindai email/URL/fragmen sekaligus.", "en": "A more comprehensive alternative for large files, scanning for emails/URLs/fragments all at once."},
 "x0025": {"id": "Alternatif yang mendekompilasi langsung ke kode semu mirip Java, umumnya lebih mudah dibaca.", "en": "An alternative that decompiles directly to Java-like pseudocode, generally easier to read."},
 "x0026": {"id": "Analisis tingkat keacakan (entropy)", "en": "Randomness (entropy) analysis"},
 "x0027": {"id": "Argumen command line proses mencurigakan bisa langsung memuat flag atau password.", "en": "A suspicious process's command-line arguments may directly contain a flag or password."},
 "x0028": {"id": "BMP adalah format paling nyaman untuk zsteg karena tidak ada kompresi yang merusak bit.", "en": "BMP is the most convenient format for zsteg because there is no compression to destroy the bits."},
 "x0029": {"id": "BMP jarang menyimpan metadata kaya, tapi tetap layak dicek.", "en": "BMP rarely stores rich metadata, but it is still worth checking."},
 "x0030": {"id": "Bandingkan dengan gambar lain (jika disediakan)", "en": "Compare with another image (if provided)"},
 "x0031": {"id": "Banyak soal CTF sengaja tidak memberi passphrase (dikosongkan).", "en": "Many CTF challenges intentionally give no passphrase (leave it empty)."},
 "x0032": {"id": "Banyak soal menggambar teks/QR code langsung di frekuensi suara, hanya terlihat di gambar ini.", "en": "Many challenges draw text/a QR code directly in the audio frequencies, visible only in this image."},
 "x0033": {"id": "Beberapa video punya lebih dari satu track audio; track kedua kerap jadi tempat flag disembunyikan (lihat kategori Audio).", "en": "Some videos have more than one audio track; the second track is often where the flag is hidden (see the Audio category)."},
 "x0034": {"id": "Bila flag ternyata berupa kredensial/hash password pengguna.", "en": "If the flag turns out to be user credentials/a password hash."},
 "x0035": {"id": "Brute-force manual seluruh 256 kemungkinan kunci XOR satu-byte sebagai upaya terakhir.", "en": "Manually brute-force all 256 possible single-byte XOR keys as a last resort."},
 "x0036": {"id": "Brute-force passphrase dengan wordlist bila password kosong tidak berhasil.", "en": "Brute-force the passphrase with a wordlist if an empty password does not work."},
 "x0037": {"id": "Buka manual di Audacity (GUI) untuk melihat spektrogram interaktif bila gambar statis kurang jelas.", "en": "Open it manually in Audacity (GUI) to view an interactive spectrogram if the static image is not clear enough."},
 "x0038": {"id": "Buka manual di Wireshark lalu File > Export Objects > HTTP bila versi command-line kurang fleksibel.", "en": "Open it manually in Wireshark, then File > Export Objects > HTTP if the command-line version is not flexible enough."},
 "x0039": {"id": "Buka ulang struktur object (dekompresi stream)", "en": "Unpack the object structure (decompress streams)"},
 "x0040": {"id": "Cari berkas menarik di memori", "en": "Search for interesting files in memory"},
 "x0041": {"id": "Cari komentar, author, atau tag kustom yang sering memuat potongan flag.", "en": "Look for comments, author, or custom tags that often contain pieces of the flag."},
 "x0042": {"id": "Cari pola flag di seluruh hasil", "en": "Search all results for the flag pattern"},
 "x0043": {"id": "Cari pola flag di seluruh hasil ekstraksi", "en": "Search all extraction results for the flag pattern"},
 "x0044": {"id": "Cari pola flag di seluruh kode", "en": "Search all the code for the flag pattern"},
 "x0045": {"id": "Cari pola flag langsung", "en": "Search directly for the flag pattern"},
 "x0046": {"id": "Carving menyeluruh", "en": "Full carving"},
 "x0047": {"id": "Carving menyeluruh sebagai langkah terakhir bila flag ternyata berada di berkas yang sudah terhapus & tidak ter-mount.", "en": "Full carving as a last step if the flag turns out to be in a deleted file that is not mounted."},
 "x0048": {"id": "Cek berkas tertanam", "en": "Check for embedded files"},
 "x0049": {"id": "Cek berkas tertanam di luar struktur GIF", "en": "Check for files embedded outside the GIF structure"},
 "x0050": {"id": "Cek command line tiap proses", "en": "Check each process's command line"},
 "x0051": {"id": "Cek data tertanam setelah penanda akhir", "en": "Check for data embedded after the end marker"},
 "x0052": {"id": "Cek jenis encoding berkas", "en": "Check the file's encoding type"},
 "x0053": {"id": "Cek juga apakah ada berkas lain (ZIP, PNG) yang ditempel di luar struktur PDF resmi.", "en": "Also check whether another file (ZIP, PNG) is appended outside the official PDF structure."},
 "x0054": {"id": "Cek komentar tersembunyi di blok Comment Extension.", "en": "Check for hidden comments in the Comment Extension block."},
 "x0055": {"id": "Cek makro VBA tersembunyi", "en": "Check for hidden VBA macros"},
 "x0056": {"id": "Cek metadata & struktur stream", "en": "Check metadata & stream structure"},
 "x0057": {"id": "Cek resource string & assets", "en": "Check string resources & assets"},
 "x0058": {"id": "Cek steganografi LSB pada piksel", "en": "Check for LSB steganography in the pixels"},
 "x0059": {"id": "Cek steganografi whitespace", "en": "Check for whitespace steganography"},
 "x0060": {"id": "Cek string & berkas tertanam", "en": "Check strings & embedded files"},
 "x0061": {"id": "Cek tag ID3/comment yang kadang memuat potongan flag.", "en": "Check ID3/comment tags, which sometimes contain pieces of the flag."},
 "x0062": {"id": "Cetak langsung ke terminal (tanda <code>-</code> berarti stdout); cari potongan flag dalam teks biasa.", "en": "Print directly to the terminal (the <code>-</code> sign means stdout); look for pieces of the flag in plain text."},
 "x0063": {"id": "Coba XOR satu-byte (bila entropy sedang)", "en": "Try single-byte XOR (if entropy is moderate)"},
 "x0064": {"id": "Coba decode Base64", "en": "Try Base64 decoding"},
 "x0065": {"id": "Coba decode ROT13 / Caesar", "en": "Try ROT13 / Caesar decoding"},
 "x0066": {"id": "Coba ekstraksi outguess (domain DCT)", "en": "Try outguess extraction (DCT domain)"},
 "x0067": {"id": "Coba ekstraksi steghide", "en": "Try steghide extraction"},
 "x0068": {"id": "Coba ekstraksi steghide tanpa password", "en": "Try steghide extraction without a password"},
 "x0069": {"id": "Coba pola flag paling umum terlebih dahulu.", "en": "Try the most common flag pattern first."},
 "x0070": {"id": "Coba sebagai string Hex murni bila Base64 gagal/menghasilkan sampah.", "en": "Try it as a pure Hex string if Base64 fails/produces garbage."},
 "x0071": {"id": "Cocokkan 16 byte pertama secara manual ke tabel magic bytes PNG jika <code>file</code> tidak mengenalinya.", "en": "Manually match the first 16 bytes against the PNG magic bytes table if <code>file</code> does not recognize it."},
 "x0072": {"id": "Cocokkan 32 byte pertama secara manual ke tabel magic bytes bila <code>file</code> hanya mencetak \"data\".", "en": "Manually match the first 32 bytes against the magic bytes table if <code>file</code> only prints \"data\"."},
 "x0073": {"id": "Cocokkan manual bila <code>file</code> gagal mengenali header yang sengaja dirusak.", "en": "Match manually if <code>file</code> fails to recognize a deliberately damaged header."},
 "x0074": {"id": "Command utama", "en": "Main command"},
 "x0075": {"id": "Daftar seluruh berkas (termasuk yang terhapus)", "en": "List all files (including deleted ones)"},
 "x0076": {"id": "Decode nada DTMF/Morse", "en": "Decode DTMF/Morse tones"},
 "x0077": {"id": "Dekode kode Morse secara manual dari pola titik-strip yang terlihat di spektrogram.", "en": "Manually decode Morse code from the dot-dash pattern visible in the spectrogram."},
 "x0078": {"id": "Dekompilasi penuh", "en": "Full decompilation"},
 "x0079": {"id": "Dekompresi manual satu content stream zlib tertentu bila qpdf tidak cukup.", "en": "Manually decompress a specific zlib content stream if qpdf is not enough."},
 "x0080": {"id": "Dipakai bila <code>unzip</code> menolak format tertentu (mis. metode kompresi yang tidak didukung).", "en": "Used when <code>unzip</code> rejects a particular format (e.g. an unsupported compression method)."},
 "x0081": {"id": "Dipakai bila entropy tidak terlalu tinggi dan dicurigai hanya disamarkan dengan XOR kunci berulang.", "en": "Used when entropy is not too high and the data is suspected to be merely disguised with a repeating-key XOR."},
 "x0082": {"id": "Dipakai bila terdengar nada telepon berulang (DTMF) dalam rekaman.", "en": "Used when repeated telephone tones (DTMF) are heard in the recording."},
 "x0083": {"id": "Dipakai khusus bila dokumen mengandung makro (umumnya format lama <code>.doc</code>/<code>.xls</code> biner OLE); makro sering memuat logika penyusun flag.", "en": "Used specifically when the document contains macros (generally the old binary OLE <code>.doc</code>/<code>.xls</code> formats); macros often contain the logic that constructs the flag."},
 "x0084": {"id": "Dipakai paralel dengan analisis Volatility sebagai jaring pengaman tambahan.", "en": "Used in parallel with Volatility analysis as an additional safety net."},
 "x0085": {"id": "Dipakai saat soal memberi dua gambar yang terlihat identik; perbedaan piksel akan ditandai merah.", "en": "Used when the challenge gives two images that look identical; pixel differences will be marked in red."},
 "x0086": {"id": "Dokumen Office modern (.docx/.xlsx/.pptx) adalah ZIP berisi berkas XML.", "en": "Modern Office documents (.docx/.xlsx/.pptx) are ZIPs containing XML files."},
 "x0087": {"id": "Ekstrak & cari pola flag di XML", "en": "Extract & search the XML for the flag pattern"},
 "x0088": {"id": "Ekstrak berkas berdasarkan inode", "en": "Extract a file by inode"},
 "x0089": {"id": "Ekstrak berkas yang mungkin tertanam", "en": "Extract possibly embedded files"},
 "x0090": {"id": "Ekstrak frame menjadi gambar diam", "en": "Extract frames as still images"},
 "x0091": {"id": "Ekstrak gambar yang tertanam", "en": "Extract embedded images"},
 "x0092": {"id": "Ekstrak objek HTTP", "en": "Extract HTTP objects"},
 "x0093": {"id": "Ekstrak seluruh teks", "en": "Extract all text"},
 "x0094": {"id": "Ekstrak thumbnail tersembunyi sebagai berkas terpisah untuk diperiksa lebih lanjut.", "en": "Extract the hidden thumbnail as a separate file for further inspection."},
 "x0095": {"id": "Ekstrak track audio tambahan", "en": "Extract additional audio tracks"},
 "x0096": {"id": "Ekstraksi LSB manual dengan PIL jika zsteg tidak mendeteksi pola apa pun.", "en": "Manual LSB extraction with PIL if zsteg does not detect any pattern."},
 "x0097": {"id": "Ekstraksi LSB manual per sampel bila steghide tidak mendeteksi payload apa pun.", "en": "Manual per-sample LSB extraction if steghide does not detect any payload."},
 "x0098": {"id": "Ekstraksi normal", "en": "Normal extraction"},
 "x0099": {"id": "Encoding paling sering dipakai lapisan pertama.", "en": "The encoding most often used for the first layer."},
 "x0100": {"id": "Entropy mendekati 8.0 menandakan data terenkripsi/terkompresi; jauh di bawah itu menandakan teks/kode mentah.", "en": "Entropy close to 8.0 indicates encrypted/compressed data; far below that indicates raw text/code."},
 "x0101": {"id": "Field Author/Company/Comments sering memuat potongan flag.", "en": "The Author/Company/Comments fields often contain pieces of the flag."},
 "x0102": {"id": "Field Author/Producer/Creator kadang memuat potongan flag.", "en": "The Author/Producer/Creator fields sometimes contain pieces of the flag."},
 "x0103": {"id": "Flag kadang disembunyikan di dalam gambar yang ditempel ke halaman PDF, bukan di teksnya.", "en": "The flag is sometimes hidden inside an image pasted onto a PDF page, not in its text."},
 "x0104": {"id": "Flag kadang disisipkan langsung di teks dokumen atau di komentar XML tersembunyi.", "en": "The flag is sometimes inserted directly into the document text or into hidden XML comments."},
 "x0105": {"id": "Flag sering hanya muncul sekilas di satu frame spesifik.", "en": "The flag often appears only briefly in one specific frame."},
 "x0106": {"id": "Fokus langsung ke berkas isi utama dokumen Word bila pencarian rekursif terlalu ramai hasil.", "en": "Focus directly on the main Word document content file if a recursive search returns too many results."},
 "x0107": {"id": "Folder <code>assets/</code> sering jadi tempat menaruh berkas tambahan (gambar, teks) yang tidak dikompilasi.", "en": "The <code>assets/</code> folder is often where additional files (images, text) that are not compiled are placed."},
 "x0108": {"id": "GIF jarang jadi wadah polyglot, tapi tetap layak dicek sebagai langkah terakhir.", "en": "GIFs are rarely polyglot containers, but they are still worth checking as a last step."},
 "x0109": {"id": "Identifikasi profil sistem operasi", "en": "Identify the operating system profile"},
 "x0110": {"id": "Identifikasi tipe & MIME", "en": "Identify type & MIME"},
 "x0111": {"id": "ImageMagick mencetak jumlah frame & dimensi tiap frame animasi.", "en": "ImageMagick prints the number of frames & the dimensions of each animation frame."},
 "x0112": {"id": "JPEG diakhiri byte <code>FF D9</code>; data tambahan setelah itu akan dideteksi.", "en": "JPEGs end with the bytes <code>FF D9</code>; any additional data after that will be detected."},
 "x0113": {"id": "Jalankan berulang untuk setiap frame (bisa dilakukan lewat loop shell) mencari LSB stego.", "en": "Run repeatedly for each frame (can be done via a shell loop) looking for LSB stego."},
 "x0114": {"id": "Jika ada arsip/gambar kedua menempel, binwalk otomatis memisahkannya ke folder <code>_target.png.extracted/</code>.", "en": "If a second archive/image is appended, binwalk automatically separates it into the <code>_target.png.extracted/</code> folder."},
 "x0115": {"id": "Jika arsip rusak/corrupt", "en": "If the archive is damaged/corrupt"},
 "x0116": {"id": "Jika arsip tidak dikunci dan tidak rusak, ini langkah tercepat.", "en": "If the archive is not locked and not corrupted, this is the fastest step."},
 "x0117": {"id": "Jika exiftool bersih, saring langsung string yang terbaca dari data biner.", "en": "If exiftool is clean, filter readable strings directly from the binary data."},
 "x0118": {"id": "Jika soal memberi kata kunci khusus, sertakan lewat opsi <code>-k</code>.", "en": "If the challenge provides a specific keyword, include it via the <code>-k</code> option."},
 "x0119": {"id": "Jika terkunci password", "en": "If it is password-locked"},
 "x0120": {"id": "Kamera, GPS, komentar, atau thumbnail mini sering menyimpan potongan flag.", "en": "Camera, GPS, comments, or a small thumbnail often store pieces of the flag."},
 "x0121": {"id": "Kartu akan menampilkan CRC error atau dimensi IHDR yang dicurigai dimanipulasi.", "en": "The card will display a CRC error or IHDR dimensions suspected of having been tampered with."},
 "x0122": {"id": "Khusus kecurigaan DNS tunneling/eksfiltrasi: lihat semua domain unik yang pernah di-query.", "en": "Specifically for suspected DNS tunneling/exfiltration: view all unique domains that were queried."},
 "x0123": {"id": "Konfirmasi cepat bahwa berkas memang APK/ZIP yang sah.", "en": "Quickly confirm that the file is indeed a valid APK/ZIP."},
 "x0124": {"id": "Konfirmasi dulu jumlah track audio yang tersedia sebelum memilih indeks <code>-map</code> yang tepat.", "en": "First confirm the number of available audio tracks before choosing the correct <code>-map</code> index."},
 "x0125": {"id": "Konfirmasi header <code>%PDF</code> sah.", "en": "Confirm that the <code>%PDF</code> header is valid."},
 "x0126": {"id": "Konfirmasi ini GIF sah sebelum memecahnya menjadi frame.", "en": "Confirm that this is a valid GIF before splitting it into frames."},
 "x0127": {"id": "Konversi dulu ke PNG bila header DIB tidak standar (misalnya berukuran 124 byte) sebelum dipindai.", "en": "Convert to PNG first if the DIB header is non-standard (for example, 124 bytes in size) before scanning it."},
 "x0128": {"id": "Lakukan juga pada hasil jadx, karena kadang satu tool melewatkan string yang ditemukan tool lain.", "en": "Do this on the jadx output as well, because sometimes one tool misses a string that another tool finds."},
 "x0129": {"id": "Langkah cepat terakhir sebelum mencoba tool yang lebih berat.", "en": "The final quick step before trying heavier tools."},
 "x0130": {"id": "Langkah terakhir untuk memastikan tidak ada arsip/gambar lain yang ditempel di container video.", "en": "The final step to ensure that no other archive/image is appended to the video container."},
 "x0131": {"id": "Langkah wajib pertama untuk semua berkas tanpa ekstensi yang jelas.", "en": "The mandatory first step for all files without a clear extension."},
 "x0132": {"id": "Lapisan klasik yang sering dikombinasikan dengan Base64/Hex.", "en": "A classic layer often combined with Base64/Hex."},
 "x0133": {"id": "Lihat daftar proses berjalan", "en": "View the list of running processes"},
 "x0134": {"id": "Lihat isi APK tanpa dekompilasi", "en": "View the contents of an APK without decompiling it"},
 "x0135": {"id": "Lihat isi tanpa mengekstrak", "en": "View the contents without extracting them"},
 "x0136": {"id": "Lihat spektrogram", "en": "View the spectrogram"},
 "x0137": {"id": "Lihat struktur internal dokumen", "en": "View the document's internal structure"},
 "x0138": {"id": "Lihat tabel partisi", "en": "View the partition table"},
 "x0139": {"id": "Me-mount partisi sebagai read-only untuk dijelajah seperti folder biasa.", "en": "Mount the partition as read-only to browse it like a regular folder."},
 "x0140": {"id": "Melihat codec, durasi, dan jumlah stream (video/audio/subtitle) sebelum ekstraksi.", "en": "View the codec, duration, and number of streams (video/audio/subtitle) before extraction."},
 "x0141": {"id": "Melihat isi satu TCP stream tertentu langsung dari tshark tanpa tool tambahan.", "en": "View the contents of a specific TCP stream directly from tshark without additional tools."},
 "x0142": {"id": "Melihat protokol apa saja yang muncul (HTTP, DNS, FTP, dll.) sebagai titik awal investigasi.", "en": "See which protocols appear (HTTP, DNS, FTP, etc.) as a starting point for the investigation."},
 "x0143": {"id": "Melihat sekilas apakah ada potongan teks bermakna di dalam data biner.", "en": "Take a quick look at whether there are meaningful text fragments inside the binary data."},
 "x0144": {"id": "Memastikan Volatility mengenali versi Windows yang didukung dalam dump ini.", "en": "Ensure that Volatility recognizes a supported Windows version in this dump."},
 "x0145": {"id": "Membuat hash lalu brute-force dengan wordlist umum.", "en": "Create a hash and then brute-force it with a common wordlist."},
 "x0146": {"id": "Memeriksa apakah ada arsip atau gambar lain yang ditempel di akhir berkas.", "en": "Check whether another archive or image is appended to the end of the file."},
 "x0147": {"id": "Memindai ratusan kombinasi bit-plane sekaligus; hasil bermakna biasanya muncul sebagai teks atau magic bytes lain.", "en": "Scan hundreds of bit-plane combinations at once; meaningful results usually appear as text or other magic bytes."},
 "x0148": {"id": "Memindai semua frame hasil ekstraksi sekaligus mencari QR code.", "en": "Scan all extracted frames at once looking for QR codes."},
 "x0149": {"id": "Memindai semua referensi berkas yang sempat terbuka di memori.", "en": "Scan all references to files that were open in memory."},
 "x0150": {"id": "Memindai tanda tangan format apa pun yang mungkin dikenali meskipun ekstensinya hilang.", "en": "Scan for signatures of any format that might be recognized even if its extension is missing."},
 "x0151": {"id": "Memperbaiki End Of Central Directory yang rusak/hilang.", "en": "Repair a corrupted/missing End Of Central Directory."},
 "x0152": {"id": "Menampilkan daftar percakapan TCP untuk menentukan koneksi mana yang paling mencurigakan.", "en": "Display the list of TCP conversations to determine which connection is the most suspicious."},
 "x0153": {"id": "Menampilkan karakter kontrol & whitespace tersembunyi (<code>$</code> di akhir baris, <code>^I</code> untuk tab, dll.).", "en": "Display control characters & hidden whitespace (<code>$</code> at the end of a line, <code>^I</code> for tab, etc.)."},
 "x0154": {"id": "Menampilkan versi PDF, jumlah halaman, dan metadata ringkas.", "en": "Display the PDF version, number of pages, and summary metadata."},
 "x0155": {"id": "Mencari histori command yang diketik di Command Prompt, termasuk yang prosesnya sudah ditutup.", "en": "Search for the history of commands typed in Command Prompt, including those whose processes have already closed."},
 "x0156": {"id": "Mencari string \"flag\" di seluruh object PDF termasuk yang belum didekompresi.", "en": "Search for the string \"flag\" across all PDF objects, including those not yet decompressed."},
 "x0157": {"id": "Mencoba memulihkan berkas apa pun yang tersembunyi di dalamnya berdasarkan signature umum.", "en": "Try to recover any files hidden inside it based on common signatures."},
 "x0158": {"id": "Menentukan offset tiap partisi sebelum menganalisis lebih dalam.", "en": "Determine the offset of each partition before analyzing further."},
 "x0159": {"id": "Mengambil isi berkas tertentu (termasuk yang sudah dihapus) berdasarkan nomor inode dari langkah sebelumnya.", "en": "Retrieve the contents of a specific file (including deleted ones) based on the inode number from the previous step."},
 "x0160": {"id": "Mengekstrak isi berkas tertentu berdasarkan alamat virtual yang ditemukan langkah sebelumnya.", "en": "Extract the contents of a specific file based on the virtual address found in the previous step."},
 "x0161": {"id": "Menghasilkan resource asli & kode smali (bytecode Dalvik yang terbaca manusia).", "en": "Produce the original resources & smali code (human-readable Dalvik bytecode)."},
 "x0162": {"id": "Mengintip daftar nama berkas di dalam arsip sebelum memutuskan langkah berikutnya.", "en": "Peek at the list of file names inside the archive before deciding on the next step."},
 "x0163": {"id": "Mengubah PDF jadi format QDF yang mudah dibaca manusia, lalu baca ulang dengan pdftotext/grep.", "en": "Convert the PDF to human-readable QDF format, then read it again with pdftotext/grep."},
 "x0164": {"id": "Menyaring seluruh hasil dekompilasi apktool sekaligus.", "en": "Filter the entire apktool decompilation output at once."},
 "x0165": {"id": "Menyaring seluruh isi partisi yang sudah di-mount.", "en": "Filter the entire contents of the mounted partition."},
 "x0166": {"id": "Menyusun ulang percakapan TCP byte demi byte, berguna untuk protokol selain HTTP.", "en": "Reconstruct the TCP conversation byte by byte, useful for protocols other than HTTP."},
 "x0167": {"id": "Mount & jelajah manual", "en": "Mount & browse manually"},
 "x0168": {"id": "OCR tiap frame satu per satu bila yang dicari adalah teks, bukan QR code.", "en": "OCR each frame one by one if you are looking for text, not a QR code."},
 "x0169": {"id": "Opsi <code>-d</code> menampilkan khusus entri yang sudah dihapus namun datanya mungkin masih ada.", "en": "The <code>-d</code> option displays only entries that have been deleted but whose data may still exist."},
 "x0170": {"id": "Opsi <code>-s</code> mengekstrak slack space, area sisa yang kadang masih menyimpan data lama.", "en": "The <code>-s</code> option extracts slack space, the leftover area that sometimes still stores old data."},
 "x0171": {"id": "Otomatisasi pemindaian seluruh frame sekaligus dalam satu perintah.", "en": "Automate scanning all frames at once in a single command."},
 "x0172": {"id": "Pastikan berkas BMP sah dan cek ukuran header DIB yang dilaporkan.", "en": "Ensure that the BMP file is valid and check the reported DIB header size."},
 "x0173": {"id": "Pastikan berkas memang PNG sah sebelum melangkah lebih jauh.", "en": "Ensure that the file is indeed a valid PNG before going further."},
 "x0174": {"id": "Pastikan format audio dikenali dengan benar.", "en": "Ensure that the audio format is recognized correctly."},
 "x0175": {"id": "Pastikan header JPEG sah (<code>FFD8FFE0</code>/<code>FFD8FFDB</code>).", "en": "Ensure that the JPEG header is valid (<code>FFD8FFE0</code>/<code>FFD8FFDB</code>)."},
 "x0176": {"id": "Pastikan ini benar-benar teks biasa (bukan UTF-16 atau biner yang disamarkan).", "en": "Ensure that this really is plain text (not UTF-16 or disguised binary)."},
 "x0177": {"id": "Pecah menjadi frame satu per satu", "en": "Split into individual frames"},
 "x0178": {"id": "Pengecekan cepat format sebelum membongkar isinya.", "en": "A quick format check before unpacking its contents."},
 "x0179": {"id": "Pengecekan cepat jenis image (raw, E01, VMDK, dst.) sebelum memilih tool yang tepat.", "en": "A quick check of the image type (raw, E01, VMDK, etc.) before choosing the right tool."},
 "x0180": {"id": "Pengecekan cepat tambahan", "en": "Additional quick check"},
 "x0181": {"id": "Periksa 54 byte pertama (header BMP standar) secara manual bila <code>file</code> ragu-ragu.", "en": "Manually inspect the first 54 bytes (the standard BMP header) if <code>file</code> is uncertain."},
 "x0182": {"id": "Periksa apakah ada berkas lain yang ditempel di akhir data audio.", "en": "Check whether another file is appended to the end of the audio data."},
 "x0183": {"id": "Periksa juga apakah ada berkas lain yang ditempel di luar struktur ZIP/OLE resmi.", "en": "Also check whether another file is appended outside the official ZIP/OLE structure."},
 "x0184": {"id": "Periksa manual apakah ada byte tambahan setelah penanda <code>IEND</code> (<code>49 45 4E 44 AE 42 60 82</code>).", "en": "Manually check whether there are extra bytes after the <code>IEND</code> marker (<code>49 45 4E 44 AE 42 60 82</code>)."},
 "x0185": {"id": "Periksa manual baris mana saja yang punya spasi mencurigakan di akhir baris.", "en": "Manually check which lines have suspicious trailing spaces at the end of the line."},
 "x0186": {"id": "Periksa manual byte-byte terakhir berkas bila binwalk tidak menemukan tanda tangan apa pun.", "en": "Manually inspect the last bytes of the file if binwalk finds no signatures at all."},
 "x0187": {"id": "Periksa metadata & string", "en": "Check metadata & strings"},
 "x0188": {"id": "Periksa metadata EXIF & thumbnail", "en": "Check EXIF metadata & thumbnail"},
 "x0189": {"id": "Periksa metadata dokumen", "en": "Check document metadata"},
 "x0190": {"id": "Periksa metadata tersembunyi", "en": "Check hidden metadata"},
 "x0191": {"id": "Periksa struktur chunk & footer", "en": "Check chunk structure & footer"},
 "x0192": {"id": "Perintah alternatif", "en": "Alternative command"},
 "x0193": {"id": "Pindai QR code / teks di tiap frame", "en": "Scan for QR codes / text in each frame"},
 "x0194": {"id": "Pindai tiap frame hasil pecahan", "en": "Scan each extracted frame"},
 "x0195": {"id": "Pola lebih longgar untuk nama event CTF selain 'flag', misalnya 'picoCTF{...}' atau 'htb{...}'.", "en": "A looser pattern for CTF event names other than 'flag', for example 'picoCTF{...}' or 'htb{...}'."},
 "x0196": {"id": "Potong manual bila binwalk menunjukkan ada signature lain menempel.", "en": "Carve manually if binwalk shows another signature appended."},
 "x0197": {"id": "Potong manual dari offset yang ditemukan binwalk.", "en": "Carve manually from the offset found by binwalk."},
 "x0198": {"id": "Potong manual mulai dari offset yang ditunjukkan binwalk bila ekstraksi otomatis gagal.", "en": "Carve manually starting from the offset indicated by binwalk if automatic extraction fails."},
 "x0199": {"id": "Potong manual sampai akhir signature EOCD bila <code>zip -FF</code> tidak cukup.", "en": "Carve manually up to the end of the EOCD signature if <code>zip -FF</code> is not enough."},
 "x0200": {"id": "Proses mencurigakan (nama aneh, parent-child tidak wajar) sering jadi petunjuk utama.", "en": "Suspicious processes (strange names, unnatural parent-child relationships) are often the main clue."},
 "x0201": {"id": "Rekonstruksi TCP stream mentah", "en": "Reconstruct the raw TCP stream"},
 "x0202": {"id": "Ringkasan protokol & percakapan", "en": "Protocol & conversation summary"},
 "x0203": {"id": "Sampling lebih rapat (10 frame/detik) bila momen flag muncul sangat singkat.", "en": "Denser sampling (10 frames/second) if the flag appears only very briefly."},
 "x0204": {"id": "Saring langsung string yang terbaca dari data biner GIF.", "en": "Filter readable strings directly from the GIF binary data."},
 "x0205": {"id": "Saring string biner langsung bila metadata kosong.", "en": "Filter binary strings directly if the metadata is empty."},
 "x0206": {"id": "Saring string biner langsung bila teks tersensor/dikompresi tidak terbaca pdftotext.", "en": "Filter binary strings directly if redacted/compressed text is not readable by pdftotext."},
 "x0207": {"id": "Saring string biner langsung sebagai pengecekan cepat tambahan.", "en": "Filter binary strings directly as an additional quick check."},
 "x0208": {"id": "Satu frame per detik; cukup untuk memindai apakah ada flag/QR yang muncul sekilas.", "en": "One frame per second; enough to scan whether a flag/QR appears briefly."},
 "x0209": {"id": "Satu perintah untuk menyaring seluruh folder hasil langkah sebelumnya.", "en": "A single command to filter the entire folder from the previous step."},
 "x0210": {"id": "Semua berkas yang pernah diunduh lewat HTTP akan disalin ke folder <code>objek_http/</code>.", "en": "All files ever downloaded over HTTP will be copied to the <code>objek_http/</code> folder."},
 "x0211": {"id": "Steganografi LSB langsung", "en": "Direct LSB steganography"},
 "x0212": {"id": "Steghide mendukung WAV selain JPEG; coba password kosong dulu.", "en": "Steghide supports WAV in addition to JPEG; try an empty password first."},
 "x0213": {"id": "String yang didefinisikan di XML resource aplikasi, sering terlewat oleh grep rekursif tahap sebelumnya.", "en": "Strings defined in the application's XML resources, often missed by the recursive grep in the previous stage."},
 "x0214": {"id": "Tampilan hierarki parent-child proses, lebih mudah menemukan proses yang \"menyusup\".", "en": "A hierarchical view of process parent-child relationships, making it easier to find processes that have \"infiltrated\"."},
 "x0215": {"id": "Tanpa <code>-d</code> untuk melihat seluruh berkas aktif terlebih dahulu sebagai pembanding.", "en": "Without <code>-d</code>, to view all active files first for comparison."},
 "x0216": {"id": "Telusuri byte demi byte secara manual bila strings tidak menunjukkan apa pun yang berguna.", "en": "Browse byte by byte manually if strings shows nothing useful."},
 "x0217": {"id": "Telusuri string & struktur manual", "en": "Browse strings & structure manually"},
 "x0218": {"id": "Tool <code>snow</code> menyembunyikan data di spasi/tab akhir baris yang tidak terlihat mata.", "en": "The <code>snow</code> tool hides data in trailing spaces/tabs at the ends of lines that are invisible to the eye."},
 "x0219": {"id": "Untuk dump Linux, cari banner kernel sebagai pengganti <code>windows.info</code>.", "en": "For a Linux dump, look for the kernel banner as a replacement for <code>windows.info</code>."},
 "x0220": {"id": "Validasi & cek metadata", "en": "Validation & metadata check"},
 "x0221": {"id": "Validasi header DIB", "en": "Validate the DIB header"},
 "x0222": {"id": "Validasi tipe & cek thumbnail tersembunyi", "en": "Validate the type & check for a hidden thumbnail"},
 "x0223": {"id": "Validasi tipe & info dasar", "en": "Validate the type & basic info"},
 "x0224": {"id": "Validasi tipe & jumlah frame", "en": "Validate the type & number of frames"},
 "x0225": {"id": "Validasi tipe asli berkas", "en": "Validate the file's true type"},
 "x0226": {"id": "Versi numerik: mencetak jumlah piksel yang berbeda tanpa membuat gambar baru.", "en": "Numeric version: prints the number of differing pixels without creating a new image."},
 "x0227": {"id": "Versi shell murni untuk ROT13 tanpa Python.", "en": "Pure shell version for ROT13 without Python."},
 "x0228": {"id": "Versi untuk arsip RAR yang terkunci password.", "en": "Version for password-locked RAR archives."},
 "x0229": {"id": "↳ Jika cara di atas tidak berhasil / tidak ditemukan apa pun:", "en": "↳ If the method above does not work / nothing is found:"},
 "copyLabel": {"id": "Salin", "en": "Copy"}
};

export const UI_STRINGS = {
 "searchPlaceholder": {
  "en": "Search commands, tools, or keywords…  ( / )",
  "id": "Cari perintah, tool, atau kata kunci…  ( / )"
 },
 "clearSearch": {
  "en": "Clear search",
  "id": "Hapus pencarian"
 },
 "stageMenu": {
  "en": "Stage menu",
  "id": "Menu tahap"
 },
 "toggleTheme": {
  "en": "Toggle theme",
  "id": "Ganti tema"
 },
 "logoAlt": {
  "en": "Case Files logo",
  "id": "Logo Berkas Investigasi"
 },
 "stageNav": {
  "en": "Stage navigation",
  "id": "Navigasi tahap"
 },
 "chooseFiletype": {
  "en": "Choose file type",
  "id": "Pilih tipe berkas"
 },
 "copyCommand": {
  "en": "Copy command",
  "id": "Salin perintah"
 },
 "copied": {
  "en": "Copied",
  "id": "Disalin"
 },
 "themeToDark": {
  "en": "Switch to dark theme",
  "id": "Ganti ke tema gelap"
 },
 "themeToLight": {
  "en": "Switch to light theme",
  "id": "Ganti ke tema terang"
 },
 "searchMatches": {
  "en": "{n} commands match your search.",
  "id": "{n} command cocok dengan pencarian."
 },
 "searchNoMatches": {
  "en": "No commands match your search.",
  "id": "Tidak ada command yang cocok dengan pencarian."
 },
 "sidebarFoot": {
  "en": "Press / to search commands. Every command copies in one click; then adjust the target file name.",
  "id": "Tekan / untuk mencari perintah. Setiap command bisa disalin satu klik, lalu sesuaikan nama berkas targetnya."
 },
 "docTitle": {
  "en": "Case Files — CTF Digital Forensics Cheatsheet",
  "id": "Berkas Investigasi — Cheatsheet CTF Digital Forensics"
 },
 "metaDescription": {
  "en": "CTF Digital Forensics investigation guide: 226 copy-ready commands across 6 stages, a 15-file-type guide, and a methodology checklist. Bilingual English/Indonesian.",
  "id": "Panduan investigasi CTF Digital Forensics: 226 perintah siap salin dalam 6 tahap, panduan 15 tipe file, dan metodologi checklist. Dwibahasa Inggris/Indonesia."
 },
 "navStage1": {
  "en": "Identification & Metadata",
  "id": "Identifikasi & Metadata"
 },
 "navStage2": {
  "en": "Strings & Decoding",
  "id": "String & Decoding"
 },
 "navStage3": {
  "en": "Steganography",
  "id": "Steganografi"
 },
 "navStage4": {
  "en": "Carving & Archives",
  "id": "Carving & Arsip"
 },
 "navStage5": {
  "en": "PCAP, Disk & Memory",
  "id": "PCAP, Disk & Memori"
 },
 "navStage6": {
  "en": "System Artifacts & Git",
  "id": "Artefak Sistem & Git"
 },
 "navFiletypes": {
  "en": "File-Type Guide",
  "id": "Panduan per Tipe File"
 },
 "navMethodology": {
  "en": "Workflow",
  "id": "Alur Kerja"
 }
};

const LANG_STORAGE_KEY = "forensics-lang";
export const SUPPORTED_LANGUAGES = ["en", "id"];
export const DEFAULT_LANGUAGE = "en";

let current = DEFAULT_LANGUAGE;
const listeners = new Set();

export function normalizeLanguage(value) {
  return SUPPORTED_LANGUAGES.includes(value) ? value : DEFAULT_LANGUAGE;
}

export function getLanguage() {
  return current;
}

export function t(key, vars = {}) {
  const entry = UI_STRINGS[key];
  let text = entry?.[current] ?? entry?.en ?? key;
  for (const [name, value] of Object.entries(vars)) {
    text = text.replaceAll(`{${name}}`, String(value));
  }
  return text;
}

export function onLanguageChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function stripTags(htmlText) {
  return htmlText.replace(/<[^>]*>/g, " ");
}

/** Make search match card text in BOTH languages, whichever is active. */
function indexCardsForSearch() {
  document.querySelectorAll(".card").forEach((card) => {
    const parts = [card.dataset.search ?? ""];
    card.querySelectorAll("[data-i18n]").forEach((el) => {
      const entry = TRANSLATIONS[el.dataset.i18n];
      if (entry) parts.push(stripTags(entry.en), stripTags(entry.id));
    });
    card.dataset.searchAll = parts.join(" ").toLowerCase();
  });
}

export function applyLanguage(lang) {
  current = normalizeLanguage(lang);
  document.documentElement.lang = current;
  document.title = t("docTitle");
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute("content", t("metaDescription"));
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const entry = TRANSLATIONS[el.dataset.i18n];
    if (entry) el.innerHTML = entry[current];
  });
  document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    for (const pair of el.dataset.i18nAttr.split(";")) {
      const [attr, key] = pair.split(":");
      if (attr && key) el.setAttribute(attr.trim(), t(key.trim()));
    }
  });
  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    const active = btn.dataset.langBtn === current;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  listeners.forEach((fn) => fn(current));
}

export function setLanguage(lang) {
  applyLanguage(lang);
  try {
    localStorage.setItem(LANG_STORAGE_KEY, current);
  } catch {
    /* storage unavailable (private mode) — language still applies */
  }
}

export function initI18n() {
  let saved = null;
  try {
    saved = localStorage.getItem(LANG_STORAGE_KEY);
  } catch {
    /* ignore */
  }
  indexCardsForSearch();
  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.langBtn));
  });
  applyLanguage(normalizeLanguage(saved));
}
