import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import VariableProximity from './components/VariableProximity';
import archaeologyImage from './assets/portfolio/archaeology.jpg';
import bazhouImage from './assets/portfolio/bazhou.jpg';
import coverImage from './assets/portfolio/cover.jpg';
import expoArtImage from './assets/portfolio/expo-art.jpg';
import geneImage from './assets/portfolio/gene-reconstruction.jpg';
import hujihuaImage from './assets/portfolio/hujihua.jpg';
import osakaImage from './assets/portfolio/osaka-earth.jpg';
import xianImage from './assets/portfolio/xian-memory.jpg';

const contact = {
  name: '郑慧敏',
  role: '空间展示设计师｜视觉艺术家',
  location: '广州 / 北京',
  email: '295241849@qq.com',
  phone: '18810875434',
};

const navItems = [
  { label: '经历', href: '#experience' },
  { label: '项目', href: '#projects' },
  { label: '优势', href: '#strengths' },
  { label: '联系', href: '#contact' },
];

const education = [
  '中央美术学院 空间展示设计 博士研究生 2025-',
  '中央美术学院 空间展示设计 硕士研究生 2016-2019',
  '中央美术学院 空间展示设计 本科 2012-2016',
];

const career = [
  {
    company: '广东太一文化科技发展有限公司',
    title: '设计主管',
    period: '2023.06-2025.07',
    city: '广州',
    detail:
      '负责团队招聘、管理与设计质量把控，主导投标策略制定、方案方向控制、项目全流程推进与跨部门协作。',
  },
  {
    company: '北京山达空间设计有限公司',
    title: '设计执行总监',
    period: '2021.10-2023.03',
    city: '北京',
    detail:
      '作为设计组负责人，主导方案深化落地与现场全流程管控，统筹工程、商务与分包协作，平衡设计效果与成本。',
  },
  {
    company: '北京山达空间设计有限公司',
    title: '设计主管',
    period: '2019-2021',
    city: '北京',
    detail:
      '配合设计总监完成委托及投标项目方案设计，参与大型博物馆与公共艺术工程从方案到落地的设计执行。',
  },
];

const stats = [
  { value: '19+', label: '委托项目设计参与' },
  { value: '8', label: '投标项目经验' },
  { value: '30k㎡+', label: '重点项目空间规模' },
  { value: '4', label: '设计奖项与荣誉' },
];

const projects = [
  {
    name: '中国考古博物馆艺术体系',
    english: 'Chinese Archaeological Museum',
    year: '2019',
    place: '北京',
    size: '约 6000 ㎡',
    role: '负责序厅整体空间设计及落地施工，配合艺术总监完成馆内及馆外二十余项艺术品深化落地对接。',
    image: archaeologyImage,
  },
  {
    name: '西安记忆一体化展陈方案设计',
    english: 'Xi’an Memory',
    year: '2020-2022',
    place: '西安',
    size: '约 8000 ㎡',
    role: '负责前期全案设计，后期深化设计及落地施工执行。项目获华鼎奖金奖。',
    image: xianImage,
  },
  {
    name: '胡姬花博物馆策划提案',
    english: 'Hujihua Brand Museum',
    year: '2022',
    place: '青岛',
    size: '品牌展厅',
    role: '围绕“承古法匠心，传天下醇香”的展示主题，建立品牌精神、传统工艺与互动体验之间的空间叙事。',
    image: hujihuaImage,
  },
  {
    name: '霸州书游客集散中心展示空间',
    english: 'Bazhou Cultural Exhibition',
    year: '2021',
    place: '霸州',
    size: '展示空间提案',
    role: '以地域文化、公共服务与沉浸式影像为线索，构建城市入口型文化展示空间。',
    image: bazhouImage,
  },
  {
    name: '上海世博会博物馆公共空间艺术计划',
    english: 'Shanghai World Expo Museum',
    year: '2018',
    place: '上海',
    size: '7 组艺术品',
    role: '配合艺术家进行公共空间艺术品的设计建模、深化表达与渲染出图。',
    image: expoArtImage,
  },
  {
    name: '寻找地球——2025日本大阪世博会主题馆',
    english: 'Looking for the Earth',
    year: '2019',
    place: '大阪',
    size: '主题馆概念设计',
    role: '以全球环境问题为议题，通过角色选择、数据反馈与沉浸场景建立具有游戏机制的展览体验。',
    image: osakaImage,
  },
  {
    name: '基因再造——大栅栏展示设计实验',
    english: 'Gene Reconstruction',
    year: '2016',
    place: '北京',
    size: '展示设计实验',
    role: '以胡同文化与城市旅游体验为研究对象，使用“砖”作为展示载体，探索街区记忆的参与式表达。',
    image: geneImage,
  },
];

const strengths = [
  {
    title: '叙事型空间策划',
    text: '将展陈主题拆解为观众动线、信息层级、空间节奏与视觉记忆点，形成可落地的叙事结构。',
  },
  {
    title: '方案到现场的闭环能力',
    text: '覆盖投标策略、概念深化、效果控制、施工衔接与跨部门沟通，减少设计与落地之间的损耗。',
  },
  {
    title: '公共文化项目经验',
    text: '长期参与博物馆、校史馆、非遗馆与公共艺术项目，理解文化内容、空间体验和公众传播的关系。',
  },
  {
    title: '团队与项目管理',
    text: '具备设计团队搭建、质量把控、成本协同与节点推进经验，适合复杂项目的综合设计管理。',
  },
];

const awards = [
  '2022《西安记忆》获第十八届中国国际建筑装饰及设计艺术博览会华鼎奖金奖',
  '2019《游戏场——2025年大阪世博会概念设计》获天鹤奖国际创新设计大赛优秀奖',
  '2017《荆洄》系列产品获九华杯国际禅意设计大赛金奖',
  '2016《基因再造——大栅栏文化展示设计实验》获中央美术学院本科生毕业创作一等奖、天鹤奖银奖',
];

function ProximityTitle({ as: Tag = 'span', className = '', label, radius = 120 }) {
  const containerRef = useRef(null);
  const [pulseKey, setPulseKey] = useState(0);

  return (
    <Tag
      className={`${className} proximity-title-container`}
      ref={containerRef}
      onClick={() => setPulseKey((key) => key + 1)}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          setPulseKey((key) => key + 1);
        }
      }}
    >
      <VariableProximity
        label={label}
        className="proximity-title"
        fromFontVariationSettings="'wght' 400, 'opsz' 12"
        toFontVariationSettings="'wght' 1000, 'opsz' 48"
        containerRef={containerRef}
        radius={radius}
        falloff="gaussian"
        pulseKey={pulseKey}
      />
    </Tag>
  );
}

function SectionHeading({ kicker, title, text }) {
  return (
    <div className="section-heading">
      <p>{kicker}</p>
      <ProximityTitle as="h2" label={title} radius={150} />
      {text ? <span>{text}</span> : null}
    </div>
  );
}

function ProjectImage({ project }) {
  return (
    <div className="project-visual">
      <img src={project.image} alt={`${project.name} 项目封面`} />
    </div>
  );
}

function App() {
  return (
    <main>
      <section className="hero" id="top">
        <img className="hero-cover" src={coverImage} alt="郑慧敏作品集 2019-2023 封面" />
        <div className="grain" />
        <nav className="nav" aria-label="主导航">
          <a className="brand" href="#top">
            ZHM
          </a>
          <div className="nav-links">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </div>
          <a className="nav-contact" href="#contact">
            联系我
          </a>
        </nav>

        <div className="hero-content shell">
          <div className="hero-copy">
            <ProximityTitle as="h1" label="郑慧敏" radius={180} />
            <p className="hero-role">空间展示设计师｜视觉艺术家</p>
            <p>
              以展陈叙事、空间秩序与视觉艺术介入公共文化现场，持续探索博物馆、校史馆、非遗馆与公共艺术项目中的体验生成。
            </p>
            <div className="hero-actions">
              <a href="#projects">查看项目</a>
              <a href="#contact">建立联系</a>
            </div>
          </div>
        </div>
      </section>

      <section className="experience section" id="experience">
        <div className="shell split-grid">
          <div className="portrait-block">
            <div className="portrait">
              <span>ZH</span>
            </div>
            <div className="contact-strip">
              <p>{contact.location}</p>
              <p>{contact.email}</p>
              <p>{contact.phone}</p>
            </div>
          </div>

          <div>
            <SectionHeading
              kicker="Profile"
              title="在文化空间中建立叙事、体验与落地之间的关系"
              text="从中央美术学院空间展示设计本科、硕士到博士阶段，持续围绕展示空间、公共文化与视觉艺术进行设计实践。"
            />
            <div className="timeline">
              {career.map((item) => (
                <article key={`${item.company}-${item.period}`} className="timeline-item">
                  <div>
                    <span>{item.period}</span>
                    <strong>{item.city}</strong>
                  </div>
                  <h3>{item.title}</h3>
                  <p className="company">{item.company}</p>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
            <div className="education">
              <h3>教育经历</h3>
              {education.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="shell stats-grid">
          {stats.map((stat, index) => (
            <div className={`stat-card stat-card-${index + 1}`} key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section projects" id="projects">
        <div className="shell">
          <SectionHeading
            kicker="Selected Works"
            title="展陈项目"
          />
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.name}>
                <ProjectImage project={project} />
                <div className="project-info">
                  <div className="project-meta">
                    <span>{project.year}</span>
                    <span>{project.place}</span>
                    <span>{project.size}</span>
                  </div>
                  <ProximityTitle as="h3" label={project.name} radius={120} />
                  <em>{project.english}</em>
                  <p>{project.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section strengths" id="strengths">
        <div className="shell">
          <SectionHeading
            kicker="Capabilities"
            title="个人优势"
            text="能力结构围绕公共文化项目的概念生成、方案表达、过程协同与现场落地展开。"
          />
          <div className="strength-grid">
            {strengths.map((item, index) => (
              <article className="strength-card" key={item.title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="awards">
        <div className="shell awards-grid">
          <h2>奖项与荣誉</h2>
          <div>
            {awards.map((award) => (
              <p key={award}>{award}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-end" id="contact">
        <div className="shell contact-layout">
          <div>
            <p>Contact</p>
            <h2>让空间成为可被感知、记忆与传播的文化现场。</h2>
          </div>
          <div className="contact-card">
            <span>{contact.name}</span>
            <strong>{contact.role}</strong>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href="#top">返回首页</a>
          </div>
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
