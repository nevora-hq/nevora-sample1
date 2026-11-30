import Head from "next/head";
import Link from "next/link";
import Layout from "../components/Layout";
import HeroBanner from "../components/HeroBanner";
import SmallParticles from "../components/SmallParticles";
import Photo from "../components/Photo";
import PhotoCarousel from "../components/PhotoCarousel";
import SeasonalSlider from "../components/SeasonalSlider";
import MenuSlider from "../components/MenuSlider";
import CourseCards from "../components/CourseCards";
import StoreInfo from "../components/StoreInfo";
import InstagramEmbed from "../components/InstagramEmbed";
import FaqAccordion from "../components/FaqAccordion";
import Cta from "../components/Cta";
import { buildRestaurantJsonLd, buildFaqJsonLd } from "../lib/structuredData";
import { SITE, REEL_LINK, CONCEPT, MENU_GUIDE, MENU_NOTE, IMAGES, FAQS } from "../lib/siteConfig";

export async function getStaticProps() {
  return { props: { jsonLd: [buildRestaurantJsonLd(), buildFaqJsonLd(FAQS)].filter(Boolean) } };
}

export default function Home({ jsonLd }) {
  return (
    <Layout
      title={`${SITE.name}｜津本式熟成魚と3年熟成赤酢のシャリ`}
      description={SITE.description}
      canonicalPath="/"
      fullWidth
      jsonLd={jsonLd}
      hero={<HeroBanner />}
    >
      {/* ヒーロー写真が入ったら、LCP対策として preload を出す（srcSet/sizes は HeroBanner と同じにする） */}
      {IMAGES.hero && (
        <Head>
          <link
            rel="preload"
            as="image"
            href={`${IMAGES.hero}.webp`}
            imageSrcSet={`${IMAGES.hero}-640.webp 640w, ${IMAGES.hero}-1024.webp 1024w`}
            imageSizes="100vw"
            type="image/webp"
            fetchPriority="high"
          />
        </Head>
      )}

      <div className="home-page">
        {/* ---- コンセプト ---- */}
        <section className="home-stripe home-intro home-zone-1">
          <div className="container">
            {/* 写真（左）と縦書きの見出し（右）を並べ、本文は横書きで下に続ける */}
            <div className="intro-feature">
              <div className="intro-photo">
                <Photo base={IMAGES.intro} widths={[640, 870]} label="写真（お店の紹介）" />
              </div>
              <h2 className="intro-title intro-title--vertical">
                {/* 「、」で2列に分け、「、」自体は表示しない。助詞は小さくする */}
                {CONCEPT.title.split("、").map((part) => (
                  <span key={part} className="intro-title-col">
                    <SmallParticles text={part} />
                  </span>
                ))}
              </h2>
            </div>
            {/* 1段落目は導入の一文として写真の下に。2・3段落目は「写真＋文章」を左右交互に並べる */}
            <p className="intro-body intro-lead">{CONCEPT.body[0]}</p>
            {CONCEPT.body.slice(1).map((paragraph, i) => (
              <div key={paragraph} className={`intro-row${i % 2 === 1 ? " intro-row--reverse" : ""}`}>
                <div className={`intro-photo intro-photo--side${Array.isArray(IMAGES.introSide[i]) ? " intro-photo--tall" : ""}`}>
                  {Array.isArray(IMAGES.introSide[i]) ? (
                    <PhotoCarousel bases={IMAGES.introSide[i]} captions={IMAGES.introSideCaptions[i]} label={i === 0 ? "大将プレミアムおまかせの写真" : "握りの写真"} />
                  ) : (
                    <Photo
                      base={IMAGES.introSide[i]}
                      widths={[640, 870]}
                      label={`写真（${i === 0 ? "大将プレミアムおまかせ" : "シャリ・握り"}）`}
                    />
                  )}
                  <span className="intro-photo-tag" aria-hidden="true">
                    <SmallParticles text={i === 0 ? "大将プレミアムおまかせ" : "熟成と赤酢のシャリ"} />
                  </span>
                </div>
                <p className="intro-body intro-body--side">{paragraph}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 横長の写真（lib/siteConfig.js の IMAGES.strip。仮の写真） */}
        <div className="home-strip">
          <Photo base={IMAGES.strip} widths={[640, 1024, 1600]} />
        </div>

        {/* ---- お品書き（おつまみコースを主役に） ---- */}
        <section className="home-stripe home-stripe--tint home-zone-2" id="menu">
          <div className="container container--wide">
            <h2 className="section-title">お品書き</h2>
            <p className="section-lead">
              <strong>{MENU_GUIDE.title}</strong>
              <br />
              {MENU_GUIDE.body}
              <br />
              {MENU_NOTE}
            </p>
            <MenuSlider kind="food" label="料理メニューの画像" />
            <CourseCards group="regular" compact slider />
          </div>
        </section>

        {/* ---- 期間限定メニュー・お飲み物 ---- */}
        <section className="home-stripe home-stripe--tint home-zone-3" id="seasonal-drink">
          <div className="container container--wide">
            <SeasonalSlider size="small" />
            <h3 className="home-subtitle">お飲み物</h3>
            <MenuSlider kind="drink" label="お酒メニューの画像" />
            <p className="section-more">
              <Link href="/menu">期間限定コース・アラカルト・お飲み物を見る →</Link>
            </p>
          </div>
        </section>

        {/* ---- 店舗情報（定休日の例外を強調・Googleマップ） ---- */}
        <section className="home-stripe home-zone-4" id="access">
          <div className="container container--wide">
            <h2 className="section-title">店舗情報</h2>
            <StoreInfo />
          </div>
        </section>

        {/* ---- Instagram（ページ最下部付近） ---- */}
        <section className="home-stripe home-stripe--tint home-zone-5" id="instagram">
          <div className="container container--wide">
            <h2 className="section-title">Instagram</h2>
            <p className="section-lead">実際のコースのお料理は、当店の公式Instagramにて多数ご紹介しております。</p>
            <InstagramEmbed />
            <div className="home-reel">
              <a href={REEL_LINK.href} target="_blank" rel="noopener noreferrer" className="reel-link">
                <img
                  src={REEL_LINK.image}
                  width={REEL_LINK.width}
                  height={REEL_LINK.height}
                  alt={REEL_LINK.alt}
                  loading="lazy"
                  decoding="async"
                />
              </a>
            </div>
            <p className="instagram-link">
              <a href={REEL_LINK.href} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
                {REEL_LINK.caption}
              </a>
            </p>
          </div>
        </section>

        {/* ---- よくあるご質問 ---- */}
        <section className="home-stripe home-zone-5" id="faq">
          <div className="container container--wide">
            <div className="narrow-block">
              {/* 全体を開閉式にし、中に質問ごとの開閉式を入れる（回答は閉じていてもHTMLに含まれる） */}
              <details className="faq-group">
                <summary className="faq-group-title">
                  <h2>よくあるご質問</h2>
                  <span className="faq-group-count">{FAQS.length}件</span>
                </summary>
                <div className="faq-group-body">
                  <FaqAccordion items={FAQS} />
                </div>
              </details>
            </div>
          </div>
        </section>

        <div className="home-zone-5">
          <Cta />
        </div>
      </div>
    </Layout>
  );
}
