"use client";

import { FormEvent, useEffect, useState } from "react";
import styles from "./PetCareLanding.module.css";

const services = [
  {
    title: "基础香氛洗",
    price: "¥88 起",
    image:
      "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80",
    alt: "两只洗护后状态良好的狗狗",
    description:
      "适合日常清洁，包含温水洗浴、吹干梳理、耳道清洁、脚底毛修整。",
    tags: ["小型犬友好", "低敏洗剂"],
  },
  {
    title: "猫咪舒缓洗护",
    price: "¥168 起",
    image:
      "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=900&q=80",
    alt: "一只放松的猫咪",
    description:
      "猫咪专属安静时段，减少等待和噪音，包含去浮毛、指甲修剪和基础检查。",
    tags: ["猫狗分区", "舒缓护理"],
  },
  {
    title: "造型精修护理",
    price: "¥238 起",
    image:
      "https://images.unsplash.com/photo-1583511655826-05700d52f4d9?auto=format&fit=crop&w=900&q=80",
    alt: "美容后趴在地上的小狗",
    description:
      "适合泰迪、比熊、雪纳瑞等造型需求，含毛发修型、局部打结处理和护理建议。",
    tags: ["精致修型", "毛结处理"],
  },
];

const environmentSlides = [
  {
    image: "/assets/environment-reception.png",
    alt: "高端宠物洗护店接待与零售等候区",
    label: "01 · 接待零售区",
    title: "到店先放松，再确认护理方案。",
    description:
      "石材前台、木质陈列和玻璃隔断让空间保持通透，家长可以在等候区清晰了解宠物洗护流程。",
  },
  {
    image: "/assets/environment-bathing.png",
    alt: "高端宠物洗护店洗澡与吹干功能区",
    label: "02 · 洗护吹干区",
    title: "恒温、分区、可视的洁净流程。",
    description:
      "独立浴台、暖光收纳和防滑地面兼顾清洁效率与宠物安全，降低洗澡与吹干时的紧张感。",
  },
  {
    image: "/assets/environment-styling.png",
    alt: "高端宠物洗护店造型精修与猫咪舒缓区",
    label: "03 · 造型护理区",
    title: "精修台旁，也留出猫咪舒缓角落。",
    description:
      "专业梳剪工具有序陈列，柔和灯光帮助美容师判断毛流和轮廓，护理完成后更干净自然。",
  },
];

const features = [
  {
    icon: "温",
    title: "恒温洗护间",
    description:
      "洗澡、吹干区域保持舒适温度，降低幼宠、老年宠受凉风险。",
  },
  {
    icon: "净",
    title: "一客一消毒",
    description:
      "浴盆、梳剪工具和操作台按批次消毒，猫狗毛巾分色独立使用。",
  },
  {
    icon: "记",
    title: "专属洗护档案",
    description:
      "记录常用洗剂、皮毛变化和造型偏好，下次到店无需重复沟通。",
  },
];

const reviews = [
  {
    initials: "周",
    name: "周小姐",
    pet: "比熊 · 造型精修护理",
    quote:
      "我家比熊很怕吹风，店员一直慢慢安抚，还把耳朵发红的问题提醒了我。修完特别圆，回家还很放松。",
  },
  {
    initials: "陈",
    name: "陈先生",
    pet: "英短 · 猫咪舒缓洗护",
    quote:
      "猫咪第一次在外面洗澡没有崩溃，预约的是安静时段，整个流程很快也很稳，浮毛处理得很干净。",
  },
  {
    initials: "许",
    name: "许女士",
    pet: "柯基 · 基础香氛洗",
    quote:
      "店里没有很重的香味，洗完是淡淡的干净味。美容师会提前问细节，剪指甲也非常利落。",
  },
];

export function PetCareLanding() {
  const [environmentIndex, setEnvironmentIndex] = useState(0);
  const [formNote, setFormNote] = useState("");
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    const today = new Date();
    today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
    setMinDate(today.toISOString().slice(0, 10));

    const timer = window.setInterval(() => {
      setEnvironmentIndex((current) => (current + 1) % environmentSlides.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, []);

  function goToEnvironmentSlide(index: number) {
    setEnvironmentIndex(
      (index + environmentSlides.length) % environmentSlides.length,
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = data.get("name")?.toString() || "你";
    const pet = data.get("pet")?.toString() || "宠物";
    const service = data.get("service")?.toString() || "洗护服务";

    setFormNote(
      `${name}，${pet}的${service}预约已收到，我们会尽快联系你确认时间。`,
    );
    form.reset();
  }

  return (
    <>
      <header className={styles.topbar}>
        <nav className={styles.nav} aria-label="主导航">
          <a className={styles.brand} href="#top" aria-label="暖爪宠物洗护首页">
            <span className={styles.logo}>爪</span>
            <span>暖爪宠物洗护</span>
          </a>
          <div className={styles.navLinks}>
            <a href="#services">洗护套餐</a>
            <a href="#environment">店内环境</a>
            <a href="#about">门店优势</a>
            <a href="#booking">立即预约</a>
            <a href="#reviews">客户评价</a>
          </div>
          <a className={styles.btn} href="#booking">
            预约洗护
          </a>
        </nav>
      </header>

      <main id="top">
        <section className={styles.hero} aria-label="暖爪宠物洗护首屏">
          <div className={styles.heroInner}>
            <span className={styles.eyebrow}>
              预约制服务 · 猫狗分区 · 可视化洗护
            </span>
            <h1>让毛孩子干净、松弛、香香回家。</h1>
            <p>
              暖爪为猫咪和狗狗提供温和洗澡、精修美容、皮毛护理与基础健康观察。每一次洗护都按宠物性格和毛发状态定制节奏。
            </p>
            <div className={styles.heroActions}>
              <a className={styles.btn} href="#booking">
                今天预约
              </a>
              <a className={`${styles.btn} ${styles.secondary}`} href="#services">
                查看套餐
              </a>
            </div>
          </div>
          <div className={styles.heroStrip} aria-label="门店数据">
            <div className={styles.stat}>
              <strong>30min</strong>
              <span>到店后完成皮毛状态评估</span>
            </div>
            <div className={styles.stat}>
              <strong>1v1</strong>
              <span>美容师专人跟进洗护流程</span>
            </div>
            <div className={styles.stat}>
              <strong>96%</strong>
              <span>客户愿意再次预约</span>
            </div>
          </div>
        </section>

        <section id="services" className={styles.section}>
          <div className={styles.wrap}>
            <div className={styles.sectionHead}>
              <h2>热门洗护套餐</h2>
              <p>
                从日常清洁到造型精修，使用低刺激洗护产品，并按犬猫体型、毛量和配合度安排服务时长。
              </p>
            </div>
            <div className={styles.services}>
              {services.map((service) => (
                <article className={styles.serviceCard} key={service.title}>
                  <img src={service.image} alt={service.alt} />
                  <div className={styles.serviceBody}>
                    <div className={styles.serviceTitle}>
                      <h3>{service.title}</h3>
                      <span className={styles.price}>{service.price}</span>
                    </div>
                    <p>{service.description}</p>
                    <div className={styles.tags}>
                      {service.tags.map((tag) => (
                        <span className={styles.tag} key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.environment} ${styles.section}`} id="environment">
          <div className={styles.wrap}>
            <div className={styles.sectionHead}>
              <h2>中国高端宠物洗护空间</h2>
              <p>
                用更接近精品护理店的动线和材质，分别呈现接待零售、洗护吹干、造型护理三类功能区域。
              </p>
            </div>
            <div
              className={styles.environmentShowcase}
              aria-label="店内环境功能区域轮播"
            >
              <div
                className={styles.environmentTrack}
                style={{ transform: `translateX(-${environmentIndex * 100}%)` }}
              >
                {environmentSlides.map((slide) => (
                  <article className={styles.environmentSlide} key={slide.label}>
                    <img src={slide.image} alt={slide.alt} />
                    <div className={styles.environmentCopy}>
                      <span>{slide.label}</span>
                      <h3>{slide.title}</h3>
                      <p>{slide.description}</p>
                    </div>
                  </article>
                ))}
              </div>
              <div className={styles.environmentControls} aria-label="店内环境轮播控制">
                <button
                  className={styles.environmentBtn}
                  type="button"
                  onClick={() => goToEnvironmentSlide(environmentIndex - 1)}
                  aria-label="上一张"
                >
                  ‹
                </button>
                <div className={styles.environmentDots} aria-label="选择店内环境图片">
                  {environmentSlides.map((slide, index) => (
                    <button
                      className={`${styles.environmentDot} ${
                        index === environmentIndex ? styles.active : ""
                      }`}
                      type="button"
                      onClick={() => goToEnvironmentSlide(index)}
                      aria-label={`查看${slide.label.slice(5)}`}
                      key={slide.label}
                    />
                  ))}
                </div>
                <button
                  className={styles.environmentBtn}
                  type="button"
                  onClick={() => goToEnvironmentSlide(environmentIndex + 1)}
                  aria-label="下一张"
                >
                  ›
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className={`${styles.about} ${styles.section}`} id="about">
          <div className={`${styles.wrap} ${styles.aboutGrid}`}>
            <div
              className={styles.aboutImage}
              role="img"
              aria-label="美容师在店内照顾宠物"
            />
            <div>
              <div className={styles.sectionHead}>
                <h2>把洗护做得更安心一点</h2>
              </div>
              <p>
                我们不追求流水线速度。每只宠物到店后都会记录皮肤、毛量、耳朵、指甲和情绪状态，再决定洗护产品和吹风方式。
              </p>
              <div className={styles.features}>
                {features.map((feature) => (
                  <div className={styles.feature} key={feature.title}>
                    <div className={styles.featureIcon}>{feature.icon}</div>
                    <div>
                      <h3>{feature.title}</h3>
                      <p>{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={`${styles.booking} ${styles.section}`} id="booking">
          <div className={`${styles.wrap} ${styles.bookingGrid}`}>
            <div className={styles.bookingCopy}>
              <h2>预约到店时间</h2>
              <p>提交后我们会在营业时间内联系你确认宠物情况、套餐价格和可到店时段。</p>
              <div className={styles.hours}>
                <strong>营业时间</strong>
                周一至周五 10:00-20:00
                <br />
                周六至周日 09:30-21:00
                <br />
                地址：城市花园路 88 号暖爪宠物洗护
              </div>
              <div className={styles.mapCard} aria-label="暖爪宠物洗护定位图">
                <svg viewBox="0 0 720 360" role="img" aria-labelledby="mapTitle mapDesc">
                  <title id="mapTitle">暖爪宠物洗护门店定位图</title>
                  <desc id="mapDesc">
                    门店位于城市花园路88号，靠近花园公园、中央广场和城市大道。
                  </desc>
                  <rect width="720" height="360" fill="#edf4f1" />
                  <path d="M0 108 H720" stroke="#cadbd4" strokeWidth="18" />
                  <path d="M0 255 H720" stroke="#cadbd4" strokeWidth="22" />
                  <path d="M142 0 V360" stroke="#d7e4df" strokeWidth="18" />
                  <path d="M384 0 V360" stroke="#cadbd4" strokeWidth="24" />
                  <path d="M596 0 V360" stroke="#d7e4df" strokeWidth="16" />
                  <path
                    d="M84 332 C168 260 224 224 328 230 C424 235 503 176 640 46"
                    fill="none"
                    stroke="#8bc6b2"
                    strokeWidth="18"
                    strokeLinecap="round"
                  />
                  <rect x="32" y="26" width="168" height="56" rx="8" fill="#d8eadf" />
                  <rect x="438" y="238" width="206" height="68" rx="8" fill="#f6d6ce" />
                  <rect x="458" y="42" width="126" height="48" rx="8" fill="#fff7df" />
                  <text x="68" y="60" fill="#52625f" fontSize="22">
                    花园公园
                  </text>
                  <text x="486" y="280" fill="#52625f" fontSize="22">
                    中央广场
                  </text>
                  <text x="479" y="73" fill="#52625f" fontSize="18">
                    城市大道
                  </text>
                  <text
                    x="404"
                    y="202"
                    fill="#52625f"
                    fontSize="18"
                    transform="rotate(-90 404 202)"
                  >
                    花园路
                  </text>
                  <g transform="translate(344 126)">
                    <path
                      d="M48 0 C22 0 0 21 0 48 C0 84 48 132 48 132 C48 132 96 84 96 48 C96 21 74 0 48 0 Z"
                      fill="#1f8a70"
                    />
                    <circle cx="48" cy="47" r="22" fill="#ffffff" />
                    <text
                      x="48"
                      y="56"
                      textAnchor="middle"
                      fill="#1f8a70"
                      fontSize="25"
                      fontWeight="800"
                    >
                      爪
                    </text>
                  </g>
                  <rect x="282" y="270" width="180" height="48" rx="8" fill="#1e2b29" opacity="0.9" />
                  <text
                    x="372"
                    y="301"
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="20"
                    fontWeight="700"
                  >
                    城市花园路 88 号
                  </text>
                </svg>
                <div className={styles.mapCaption}>
                  <div>
                    <strong>暖爪宠物洗护</strong>
                    城市花园路 88 号，近中央广场东门
                  </div>
                  <span>导航搜索：暖爪宠物洗护</span>
                </div>
              </div>
            </div>

            <form className={styles.bookingPanel} onSubmit={handleSubmit}>
              <div className={styles.formGrid}>
                <label>
                  你的称呼
                  <input name="name" type="text" placeholder="例如：林女士" required />
                </label>
                <label>
                  联系电话
                  <input name="phone" type="tel" placeholder="请输入手机号" required />
                </label>
                <label>
                  宠物类型
                  <select name="pet" required defaultValue="">
                    <option value="">请选择</option>
                    <option>猫咪</option>
                    <option>小型犬</option>
                    <option>中型犬</option>
                    <option>大型犬</option>
                  </select>
                </label>
                <label>
                  预约套餐
                  <select name="service" required defaultValue="">
                    <option value="">请选择</option>
                    <option>基础香氛洗</option>
                    <option>猫咪舒缓洗护</option>
                    <option>造型精修护理</option>
                    <option>到店评估后推荐</option>
                  </select>
                </label>
                <label>
                  期望日期
                  <input name="date" type="date" min={minDate} required />
                </label>
                <label>
                  期望时间
                  <select name="time" required defaultValue="">
                    <option value="">请选择</option>
                    <option>上午 10:00-12:00</option>
                    <option>下午 13:00-17:00</option>
                    <option>晚上 18:00-20:30</option>
                  </select>
                </label>
                <label className={styles.full}>
                  宠物情况备注
                  <textarea
                    name="message"
                    placeholder="例如：胆子比较小、有皮肤敏感、毛结较多等"
                  />
                </label>
              </div>
              <p className={styles.formNote} aria-live="polite">
                {formNote}
              </p>
              <button className={styles.btn} type="submit">
                提交预约信息
              </button>
            </form>
          </div>
        </section>

        <section id="reviews" className={styles.section}>
          <div className={styles.wrap}>
            <div className={styles.sectionHead}>
              <h2>被认真照顾过的反馈</h2>
              <p>
                洗护完成后会发送护理建议，包含毛发打结、皮肤干燥、耳道清洁等观察结果。
              </p>
            </div>
            <div className={styles.reviews}>
              {reviews.map((review) => (
                <article className={styles.review} key={review.name}>
                  <div className={styles.stars}>★★★★★</div>
                  <p>{review.quote}</p>
                  <div className={styles.person}>
                    <div className={styles.avatar}>{review.initials}</div>
                    <div>
                      <strong>{review.name}</strong>
                      <span>{review.pet}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerRow}>
          <div>
            <strong>暖爪宠物洗护</strong> · 专业洗澡美容与皮毛护理
          </div>
          <div className={styles.footerMeta}>
            <span>地址：城市花园路 88 号，近中央广场东门</span>
            <span>电话：400-880-6620 · 微信：WarmPawsCare</span>
          </div>
        </div>
      </footer>
    </>
  );
}
