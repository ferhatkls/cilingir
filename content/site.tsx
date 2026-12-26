import {
  Phone,
  MessageCircle,
  MapPin,
  Clock3,
  KeyRound,
  ArrowUpRight,
  ArrowRight,
  Plus,
  Check,
} from "lucide-react";
import { nav, paths, services, groups, areas, phone, scope } from "./data";
import photos from "./photos.json";
import { MenuBar } from "./ui";
export const meta = {
  title: {
    default: "Kilit Usta | İstanbul Çilingir Servisi",
    template: "%s | Kilit Usta",
  },
  description: "İstanbul Anadolu Yakası için örnek mobil çilingir hizmetleri.",
  robots: { index: false },
};
const call = phone ? "tel:+" + phone : "/iletisim#telefon",
  wa = phone ? "https://wa.me/" + phone : "/iletisim#mesaj";
function Logo() {
  return (
    <a className="logo" href="/">
      <KeyRound />
      Kilit<span>Usta</span>
    </a>
  );
}
function Actions() {
  return (
    <div className="actions">
      <a className="btn" href={call}>
        <Phone />
        Hemen Ara
      </a>
      <a className="btn outline" href={wa}>
        <MessageCircle />
        WhatsApp
      </a>
    </div>
  );
}
function Go({ i = 5, label = nav[i] }: { i?: number; label?: string }) {
  return (
    <a className="go" href={paths[i]}>
      {label}
      <ArrowUpRight />
    </a>
  );
}
function Pic({ id, alt = "" }: { id: number; alt?: string }) {
  return (
    <img
      src={photos.find((p) => p.src === "/" + id + ".webp")!.src}
      alt={alt}
    />
  );
}
type Children = { children: React.ReactNode };
export function Frame({ children }: Children) {
  return (
    <>
      <div className="top">
        <div className="wrap">
          <a href="/bolgeler">
            <MapPin /> İstanbul Anadolu Yakası
          </a>
          <span>
            <Clock3 /> 7/24 Çilingir Servisi
          </span>
          <small>Örnek site</small>
        </div>
      </div>
      <header>
        <div className="wrap">
          <Logo />
          <MenuBar />
          <a href={call} className="btn">
            <Phone />
            Hemen Ara
          </a>
        </div>
      </header>
      <main>{children}</main>
      <footer>
        <div className="wrap">
          <div>
            <Logo />
            <p>
              İstanbul Anadolu Yakası
              <br />
              Mobil çilingir servisi
            </p>
          </div>
          <div>
            {nav.map(
              (n, i) =>
                i !== 5 && (
                  <a href={paths[i]} key={n}>
                    {n}
                  </a>
                ),
            )}
          </div>
          <a className="footerContact" href="/iletisim#telefon">
            Bize ulaşın <ArrowUpRight />
          </a>
        </div>
        <div className="wrap note">
          Kilit Usta bir demo markadır. Bölge, ekip ve çalışma bilgileri
          örnektir. Fotoğraflar temsilidir.
        </div>
      </footer>
      <div className="dock">
        <a href={call}>
          <Phone />
          Ara
        </a>
        <a href={wa}>
          <MessageCircle />
          WhatsApp
        </a>
      </div>
    </>
  );
}
function Block({
  title,
  tag,
  children,
  tone = "",
}: Children & { title: string; tag: string; tone?: string }) {
  return (
    <section className={tone}>
      <div className="wrap">
        <small>{tag}</small>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}
function Steps({ items }: { items: readonly (readonly string[])[] }) {
  return (
    <div className="grid">
      {items.map(([a, b], i) => (
        <article key={a}>
          <em>0{i + 1}</em>
          <h3>{a}</h3>
          <p>{b}</p>
        </article>
      ))}
    </div>
  );
}
function Questions({ items }: { items: readonly (readonly string[])[] }) {
  return (
    <div>
      {items.map(([q, a]) => (
        <details key={q}>
          <summary>
            {q}
            <Plus />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
function Gallery({ ids, caps }: { ids: number[]; caps: string[] }) {
  return (
    <div className="grid">
      {ids.map((id, i) => (
        <figure key={id}>
          <div className="photo">
            <Pic id={id} alt={caps[i]} />
          </div>
          <figcaption>{caps[i]}</figcaption>
        </figure>
      ))}
    </div>
  );
}
function Home() {
  return (
    <>
      <div className="hero">
        <Pic id={13} />
        <div className="wrap">
          <div className="eyebrow">
            <b />
            7/24 ACİL ÇİLİNGİR
          </div>
          <h1>
            Kapıda mı kaldınız?
            <br />
            <span>Biz buradayız.</span>
          </h1>
          <p>
            Ev, iş yeri ve araçlarınız için İstanbul Anadolu Yakası’nda günün
            her saati mobil çilingir hizmeti.
          </p>
          <Actions />
        </div>
      </div>

      <section className="directory">
        <div className="wrap">
          <div className="directoryTitle">
            <h2>Çilingir hizmetleri</h2>
            <Go i={1} label="Tüm hizmetler" />
          </div>
          <div className="catalog">
            {services.map(([slug, name, , id], index) => (
              <article key={slug}>
                <div className="preview">
                  <Pic id={id} alt={name} />
                </div>
                <a className="serviceName" href={"/hizmetler/" + slug}>
                  <span>0{index + 1}</span>
                  {name}
                  <ArrowUpRight />
                </a>
                <Go label="İletişim" />
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="journey">
        <div className="wrap">
          <div>
            <small>Nasıl çalışıyoruz?</small>
            <h2>
              İlk aramadan
              <br />
              kapınız açılana kadar
            </h2>
            <Go label="Ekiple görüşün" />
          </div>
          <ol>
            {[
              [
                "Günün her saati arayın",
                "Gece ya da gündüz, sorunu ve bulunduğunuz mahalleyi anlatın.",
              ],
              [
                "Usta adresinize gelsin",
                "Size yakın mobil ekibi yönlendirip tahmini varış saatini paylaşalım.",
              ],
              [
                "Önce fiyatı öğrenin",
                "Usta yerinde inceleme yapsın. İşçilik ve parça bedelini siz onaylayınca ilerleyelim.",
              ],
              [
                "Kapınızı birlikte kontrol edelim",
                "Erişim yetkinizi doğruladıktan sonra işlemi tamamlayıp kilidi sizinle deneyelim.",
              ],
            ].map(([a, b]) => (
              <li key={a}>
                <h3>{a}</h3>
                <p>{b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Block
        tone="dark"
        tag="Neden Kilit Usta?"
        title="Kapınızda kimin olduğunu bilin."
      >
        <div className="split">
          <Pic id={67} />
          <div>
            {[
              "Gelmeden önce görevli bilgisini paylaşırız.",
              "Mümkünse mevcut donanımı koruruz.",
              "Ek masraflar için yeniden onay alırız.",
            ].map((t) => (
              <h3 key={t}>
                <Check /> {t}
              </h3>
            ))}
            <Go i={2} />
          </div>
        </div>
      </Block>
      <Block tag="Galeri" title="İşimize yakından bakın">
        <Gallery
          ids={[5, 2, 44]}
          caps={["Kapı donanımı", "Kilit montajı", "Araç anahtarları"]}
        />
        <Go i={3} label="Tüm görseller" />
      </Block>
      <Block
        tone="light"
        tag="Örnek müşteri yorumları"
        title="Servis deneyimleri"
      >
        <div className="grid">
          {[
            "“Gece kapıda kaldım. Telefonda ne kadar bekleyeceğimi söylediler, geldiğinde ustanın adını biliyordum.”",
            "“Yeni evimizin kilidini değiştirirken seçenekleri tek tek anlattılar. Anahtarları beraber denedik.”",
            "“Arabanın otoparktaki yerini paylaştım. Girişte buluşup doğrudan araca geçtik.”",
          ].map((q, i) => (
            <article key={q}>
              <h3>{q}</h3>
              {areas[i][0]} · Örnek yorum
            </article>
          ))}
        </div>
      </Block>
      <Block tag="Merak edilenler" title="Servis çağırmadan önce">
        <Questions
          items={[
            [
              "Anahtarım içeride, kilit değişecek mi?",
              "Kapı yalnızca çekildiyse değişim gerekmeyebilir. Kesin bilgi yerinde incelemeyle verilir.",
            ],
            [
              "Hangi ilçelere geliyorsunuz?",
              "Örnek servis hattı Kadıköy, Üsküdar, Maltepe ve Ataşehir’i kapsıyor.",
            ],
            [
              "WhatsApp üzerinden konum gönderebilir miyim?",
              "Mesaj kanalından harita konumunuzu ve kapı türünü iletebilirsiniz.",
            ],
          ]}
        />
        <Go i={4} />
      </Block>
    </>
  );
}
function Inner({ i }: { i: number }) {
  const s = services[i - 7],
    title = nav[i] ?? s[1];
  return (
    <>
      <div className="intro">
        <div className="wrap split">
          <div>
            <small>
              <a href="/">Ana Sayfa</a> /{" "}
              {s ? <a href="/hizmetler">Hizmetler</a> : "Kilit Usta"}
            </small>
            <h1>{title}</h1>
            <p>
              {s
                ? s[5]
                : [
                    "",
                    "Kapınız, aracınız veya kasanız için doğru servisi bulun.",
                    "Mahalle atölyesinden kapınıza uzanan örnek işletme hikâyemiz.",
                    "Kapılar, anahtarlar ve ekipmanlar için temsili çalışma albümü.",
                    "Ücret, hazırlık ve işlem sonrası için kısa yanıtlar.",
                    "Acil durumlarda arayın, planlı işler için mesaj bırakın.",
                    "Anadolu Yakası’ndaki örnek mobil servis rotamız.",
                  ][i]}
            </p>
            <Actions />
          </div>
          <Pic id={s ? s[4] : [0, 30, 69, 51, 20, 79, 79][i]} />
        </div>
      </div>
      {s ? (
        <>
          <Block tag="Kapsam" title={s[2]}>
            <p>{scope[i - 7]} Parça ve işçilik bedelini ayrı ayrı açıklarız.</p>
            <Go label="Fiyat bilgisi alın" />
          </Block>
          <Block tone="light" tag="Yerinde servis" title={s[1] + " süreci"}>
            <Steps
              items={[
                ["İlk görüşme", s[6]],
                ["Uygulama", s[7]],
                ["Teslim", s[8]],
              ]}
            />
          </Block>
          <Block tag="Sık sorulanlar" title={s[1] + " hakkında"}>
            <Questions
              items={[
                [s[9], s[10]],
                [s[11], s[12]],
              ]}
            />
            <Go i={1} label="Diğer hizmetler" />
          </Block>
        </>
      ) : null}
      {i === 1 &&
        ["Ev ve iş yeri", "Araç ve kasa", "Teknoloji ve yedekleme"].map(
          (t, j) => (
            <Block
              key={t}
              title={t}
              tag={"0" + (j + 1)}
              tone={j === 1 ? "light" : ""}
            >
              {services.slice(j * 2, j * 2 + 2).map((x) => (
                <article className="line" key={x[0]}>
                  <KeyRound />
                  <div>
                    <h3>{x[1]}</h3>
                    {x[5]}
                  </div>
                  <a href={"/hizmetler/" + x[0]}>
                    İncele <ArrowRight />
                  </a>
                  <Go />
                </article>
              ))}
            </Block>
          ),
        )}
      {i === 2 && (
        <>
          <Block tag="Hikâyemiz" title="İlk işimiz yedek anahtardı.">
            <p>
              Kadıköy’de küçük bir tezgâhta başlayan atölyemize en sık gelen
              soru “Usta eve de gelir mi?” oldu. Önce yakın sokaklara, ardından
              komşu ilçelere servis vermeye başladık. Bugün atölyede
              hazırladığımız parçaları mobil ekiple adresinize ulaştırıyoruz.
            </p>
          </Block>
          <Block tone="light" tag="İlkeler" title="İşin başında sözümüz">
            <Steps
              items={[
                [
                  "Mahremiyet",
                  "Şifrelerinizi istemeyiz. Anahtar görüntülerini saklamayız.",
                ],
                [
                  "Onarımı öncelemek",
                  "Kullanılabilir parçaları ayırır, yalnızca gerekli değişimi öneririz.",
                ],
                [
                  "Açık teslim",
                  "Takılan parçanın bakımını ve kullanımını yerinde gösteririz.",
                ],
              ]}
            />
          </Block>
          <Block tag="Ekibimiz" title="Kim ne yapıyor?">
            <Questions
              items={[
                [
                  "Servis koordinatörü",
                  "Konumu alır, uygun ustayı belirler ve sizi bilgilendirir.",
                ],
                [
                  "Saha ustası",
                  "Yerinde inceleme, montaj ve son kontrolleri yürütür.",
                ],
                [
                  "Atölye ekibi",
                  "Yedek anahtarları hazırlar ve ürün uyumunu kontrol eder.",
                ],
              ]}
            />
          </Block>
        </>
      )}
      {i === 3 &&
        [
          [
            "Kapı ve kilitler",
            [12, 28, 94],
            ["Silindir kontrolü", "Montaj", "Bina girişi"],
          ],
          [
            "Araç ve kasa",
            [39, 49, 55],
            ["Kumandalı anahtar", "Elektronik panel", "Kasa gövdesi"],
          ],
          [
            "Atölye",
            [30, 67, 69],
            ["El aletleri", "Takım panosu", "Çalışma tezgâhı"],
          ],
        ].map(([t, ids, c], j) => (
          <Block
            key={j}
            tone={j === 1 ? "light" : ""}
            tag="Temsili fotoğraflar"
            title={String(t)}
          >
            <Gallery ids={ids as number[]} caps={c as string[]} />
          </Block>
        ))}
      {i === 4 &&
        groups.map(([t, ...q], j) => (
          <Block
            key={t}
            tag={"Konu 0" + (j + 1)}
            title={t}
            tone={j === 1 ? "light" : ""}
          >
            <Questions items={q} />
          </Block>
        ))}
      {i === 5 && (
        <>
          <Block tag="İletişim kanalları" title="Bize ulaşın">
            <div className="split">
              {["Telefon", "WhatsApp"].map((t, j) => (
                <article key={t} id={j ? "mesaj" : "telefon"}>
                  <h3>{t}</h3>
                  {phone ? (
                    <a href={j ? wa : call}>+{phone}</a>
                  ) : (
                    <p>Demo site · {t} numarası henüz tanımlanmadı.</p>
                  )}
                  {j
                    ? "Mahalle ve hizmet türünü yazın."
                    : "Acil erişim taleplerinde öncelikli kanal."}
                </article>
              ))}
            </div>
          </Block>
          <Block tone="light" tag="Örnek saatler" title="Çalışma saatleri">
            <p>Pazartesi – Pazar · Acil mobil servis 24 saat</p>
            <p>Pazartesi – Cumartesi · Atölye 09.00 – 18.00</p>
            <p>Pazar · Atölye kapalı</p>
          </Block>
          <Block tag="Harita" title="Örnek servis alanı">
            <iframe
              title="İstanbul Anadolu Yakası"
              src="https://www.openstreetmap.org/export/embed.html?bbox=28.99,40.89,29.21,41.06&amp;layer=mapnik"
            />
            <Go i={6} />
          </Block>
        </>
      )}
      {i === 6 &&
        areas.map(([t, m, n], j) => (
          <Block
            key={t}
            tag={"Rota 0" + (j + 1)}
            title={t}
            tone={j % 2 ? "light" : ""}
          >
            <h3>{m}</h3>
            <p>{n}</p>
            <Go label="Servis durumunu sorun" />
          </Block>
        ))}
    </>
  );
}
export function Page({ i }: { i: number }) {
  return <>{i ? <Inner i={i} /> : <Home />}</>;
}
