// 部署在子路径（如 GitHub Pages 的 /portfolio/）时，资源路径需带前缀
const ASSETS = `${import.meta.env.BASE_URL}assets/`

export const portfolioContent = {
  person: {
    name: '张昊天',
    title: '视觉设计师 / AI设计师 / 品牌设计师',
    location: '山东',
    profileImage: `${ASSETS}portrait.jpg`,
    intro:
      '我关注视觉系统、AI辅助创意与品牌表达之间的连接。拥有网站设计、网页开发基础、Photoshop与多种办公软件使用经验，也经历过工程学习、服役训练、无人机执照培训和团队协作项目，擅长把复杂信息整理成清晰、有秩序的视觉表达。',
  },
  contact: {
    phone: '17661312907',
    email: 'zhanghaotian176@gmail.com',
    msn: 'haotian@msn.com',
    site: 'https://pershop-ibvgpvrc.manus.space/products',
  },
  sections: [
    { id: 'hero', label: '首页' },
    { id: 'experience', label: '经历' },
    { id: 'projects', label: '项目' },
    { id: 'strengths', label: '优势' },
    { id: 'contact', label: '联系' },
  ],
  stats: [
    { value: '04+', label: '数字与设计学习经历' },
    { value: '02', label: '年高强度团队训练' },
    { value: '01', label: '个人电商网站实践' },
    { value: 'CAAC', label: '无人机驾驶证执照' },
  ],
  timeline: [
    {
      period: '2019.09 - 2022.06',
      title: '移动互联应用技术',
      detail: '学习网站开发与管理、HTML网页设计、Java语言、计算机应用等课程。',
    },
    {
      period: '2022.09 - 2024.09',
      title: '参军入伍',
      detail: '获得“四有优秀军人”荣誉，强化纪律性、抗压能力和团队协同。',
    },
    {
      period: '2024.10 - 2024.12',
      title: '无人机与职业技能训练',
      detail: '取得中国民用航空局无人机驾驶证，并在济宁市退役军人职业技能竞赛获三等奖。',
    },
    {
      period: '2025.09 - 至今',
      title: '网站合作与个人电商实践',
      detail: '与同学合作制作网站，并完成个人电子商务型网站项目。',
    },
  ],
  projects: [
    {
      title: 'AI品牌视觉实验',
      category: 'AI Design / Brand System',
      image: `${ASSETS}project-ai-brand.svg`,
      description: '以AI生成流程辅助视觉发散，建立从关键词、视觉情绪到品牌画面的快速验证路径。',
    },
    {
      title: '个人电商网站',
      category: 'Web Design / E-Commerce',
      image: `${ASSETS}project-commerce.svg`,
      description: '围绕商品展示、页面层级与转化路径进行网页设计与前端实践。',
      link: 'https://pershop-ibvgpvrc.manus.space/products',
    },
    {
      title: '无人机影像视觉策划',
      category: 'Aerial Vision / Content',
      image: `${ASSETS}project-drone.svg`,
      description: '结合无人机执照训练经验，探索空中影像、场景规划与品牌内容表达。',
    },
    {
      title: '网页设计课程作品',
      category: 'HTML / Visual Layout',
      image: `${ASSETS}project-web-layout.svg`,
      description: '基于HTML网页设计与网站开发课程，沉淀界面排版、信息组织和交互基础。',
    },
  ],
  strengths: [
    {
      title: 'AI辅助创意',
      description: '能用AI工具进行概念发散、视觉方向探索和快速方案迭代。',
    },
    {
      title: '品牌视觉系统',
      description: '关注标识、色彩、版式、材质感与品牌叙事之间的一致性。',
    },
    {
      title: '网页设计理解',
      description: '具备HTML、网站开发与管理基础，能从实现角度理解页面结构。',
    },
    {
      title: '图像与软件能力',
      description: '熟悉Photoshop、Office等常用工具，能完成视觉整理与内容呈现。',
    },
    {
      title: '跨学科视角',
      description: '电气工程、移动互联、无人机训练背景让设计判断更重视结构和执行。',
    },
    {
      title: '稳定协作',
      description: '服役经历带来纪律性、抗压能力和对团队目标的稳定投入。',
    },
  ],
}
