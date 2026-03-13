import { Job } from '../types';

export const MOCK_JOBS: Job[] = [
  {
    id: '1',
    company: '腾讯',
    title: '前端开发实习生',
    city: '深圳',
    salary: '200-400/天',
    tags: ['React', 'TypeScript', '前端', '深圳'],
    description: '负责腾讯云相关产品的前端开发与维护。',
    requirements: ['熟悉 React/Vue', '了解 Webpack/Vite', '具备良好的算法基础'],
    logo: 'https://logo.clearbit.com/tencent.com'
  },
  {
    id: '2',
    company: '阿里巴巴',
    title: 'Java后端开发工程师',
    city: '杭州',
    salary: '15k-25k',
    tags: ['Java', 'Spring Boot', '后端', '杭州'],
    description: '参与淘天集团核心业务系统的开发。',
    requirements: ['精通 Java 基础', '熟悉 MySQL 数据库', '了解分布式系统'],
    logo: 'https://logo.clearbit.com/alibaba.com'
  },
  {
    id: '3',
    company: '字节跳动',
    title: '产品经理助理',
    city: '北京',
    salary: '300-500/天',
    tags: ['产品', '数据分析', '北京', '互联网'],
    description: '协助产品经理进行需求调研与原型设计。',
    requirements: ['逻辑思维能力强', '熟练使用 Axure/Figma', '对短视频行业有热情'],
    logo: 'https://logo.clearbit.com/bytedance.com'
  },
  {
    id: '4',
    company: '百度',
    title: '算法工程师 (搜索)',
    city: '北京',
    salary: '20k-40k',
    tags: ['Python', '机器学习', '算法', '北京'],
    description: '优化百度搜索排序算法。',
    requirements: ['硕士及以上学历', '精通 Python/C++', '有 NLP 相关项目经验'],
    logo: 'https://logo.clearbit.com/baidu.com'
  },
  {
    id: '5',
    company: '美团',
    title: '运营管培生',
    city: '上海',
    salary: '10k-18k',
    tags: ['运营', '上海', '管培生', '市场'],
    description: '参与美团外卖业务的城市运营工作。',
    requirements: ['沟通能力强', '抗压能力强', '本科及以上学历'],
    logo: 'https://logo.clearbit.com/meituan.com'
  },
  {
    id: '6',
    company: '小红书',
    title: 'UI/UX 设计师',
    city: '上海',
    salary: '12k-22k',
    tags: ['UI', 'UX', '设计', '上海'],
    description: '负责小红书 App 的视觉设计与交互优化。',
    requirements: ['审美能力优秀', '精通 Figma', '有成熟作品集'],
    logo: 'https://logo.clearbit.com/xiaohongshu.com'
  },
  {
    id: '7',
    company: '哔哩哔哩',
    title: '内容运营实习生',
    city: '上海',
    salary: '150-250/天',
    tags: ['运营', 'B站', '上海', '二次元'],
    description: '负责 B 站分区内容的筛选与推广。',
    requirements: ['B 站资深用户', '文案功底好', '了解网络热梗'],
    logo: 'https://logo.clearbit.com/bilibili.com'
  },
  {
    id: '8',
    company: '华为',
    title: '嵌入式开发工程师',
    city: '西安',
    salary: '18k-30k',
    tags: ['C', '嵌入式', '西安', '硬件'],
    description: '参与华为通信设备的底层软件开发。',
    requirements: ['熟悉 C/C++', '了解 Linux 内核', '电子/通信相关专业'],
    logo: 'https://logo.clearbit.com/huawei.com'
  }
];
