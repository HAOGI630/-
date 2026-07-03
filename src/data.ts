import { StageData } from './types';

export const bookThemes = [
  { cover: "#1C1E1D", spine: "#111211", bg: "#CDE2C8", text: "#1F2922" }, // Pieces of the Action style
  { cover: "#33516E", spine: "#233A52", bg: "#BEE6E8", text: "#1A3245" }, // Flying Car style
  { cover: "#3C2825", spine: "#251816", bg: "#753930", text: "#F3E3D3" }, // Big Score style
  { cover: "#D9C8A9", spine: "#C5B28D", bg: "#2C2A28", text: "#F8F6F0" }, // Vintage Cream
  { cover: "#9FA99D", spine: "#8B9689", bg: "#EAE6DB", text: "#33312E" }  // Faded Sage
];

export const stages: StageData[] = [
  {
    id: 'samana',
    chapter: '第 1 卷',
    title: '番仔楼介绍',
    subtitle: 'LEAVING HOME',
    firstLetter: '悉',
    description: '达多知道，他必须离开。父亲的宫殿是舒适的，但不是他的归宿。他看着月光下的恒河，心中燃起了寻道的渴求。',
    quote: '我不满足。我的灵魂在寻找，我的容器需要被填满。',
    tasks: ['放弃王位尊荣与安逸', '在森林中苦修中断绝肉身妄念', '通过一切破空寻得无我之境'],
    coverImage: 'https://images.unsplash.com/photo-1544253303-3112bd081c7e?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'animism',
    chapter: '第 2 卷',
    title: '万物皆有灵',
    subtitle: 'THE AWARENESS',
    firstLetter: '世',
    description: '界在他的眼中变样了。蓝色的山峦，金色的河谷不再是幻象，而正是真理本身。',
    quote: '色彩是美丽的，是红的；河水就是河水，不是一个幻影。',
    tasks: ['告别教条寻理与神佛指引', '面对流水磐石审视万物真理', '妥协感官抛离对抗迎接自然']
  },
  {
    id: 'worldly',
    chapter: '第 3 卷',
    title: '亲历红尘',
    subtitle: 'THE WORLD',
    firstLetter: '他',
    description: '步入尘世，体验了爱情、财富和权力。在俗世的沉浮中，他尝尽了欲望的甜美与苦涩。',
    quote: '大多数人仿佛一片落叶，在空中翻滚、飘摇。',
    tasks: ['感受爱恋欲望与权柄之重', '经历失去痛苦与轮回之苦', '在厌倦中醒悟抛弃一切']
  },
  {
    id: 'river',
    chapter: '第 4 卷',
    title: '河水之歌',
    subtitle: 'THE RIVER',
    firstLetter: '他',
    description: '再次站在河边。河水在笑。在歌唱。他将所有的痛苦、欢欣与思念都汇入那一缕永恒的波纹中。',
    quote: '这一条河有成千上万的声音，但它们最终合而为一，那就是：唵。',
    tasks: ['倾听水声汇合与时间交响', '感悟生死轮回与万物合一', '最终获得平静与终极智慧']
  },
  {
    id: 'heritage',
    chapter: '第 5 卷',
    title: '华侨精神',
    subtitle: 'THE HERITAGE',
    firstLetter: '岁',
    description: '月流转，远赴重洋的先辈将汗水与乡愁化作了一座座精美的番仔楼，成为了坚韧不拔的象征。',
    quote: '树高千尺，叶落归根。',
    tasks: ['理解华侨下南洋的艰辛', '感受中西合璧的建筑美学', '传承先辈坚韧的拼搏精神']
  }
];
