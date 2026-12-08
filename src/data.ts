export type AvatarKind = 'orange' | 'gray' | 'pink' | 'purple' | 'yellow' | 'blue' | 'blue2';
export type Post = {
  id: number; image: string; author: string; location: string; avatar: AvatarKind;
  type: 'INQUIRY' | 'HELP' | 'POST' | 'INTEL'; views: number; title: string;
  preview: string; request: boolean; height: number;
};

export const posts: Post[] = [
  { id: 1, image: 'de85c.png', author: 'wordington', location: 'Sixth Street', avatar: 'orange', type: 'INQUIRY', views: 2400, title: 'A Monster Shark Appeared On Sixth Street This Afternoon!', preview: 'I’ve seen and capture a shark thiren with maid costume', request: true, height: 458 },
  { id: 2, image: 'a51bf.png', author: 'noah2022', location: 'Barnt Construction', avatar: 'gray', type: 'POST', views: 167, title: 'Who’s The Strongest On Cunning Hares Is?', preview: 'Anyone know about these people? Yep, Cunning Hares', request: false, height: 434 },
  { id: 3, image: '98b11.png', author: 'dottore', location: 'Lumina Square', avatar: 'pink', type: 'POST', views: 235, title: 'Best Place To Find Secondhand Bangboo On Outer Ring', preview: 'Anyone that loved to thrift secondhand Bangboo?', request: false, height: 458 },
  { id: 4, image: 'f288b.png', author: 'mrintel', location: 'Lumina Square', avatar: 'purple', type: 'INTEL', views: 1225, title: 'There’s A New Hollow Space Soon!', preview: 'Today I’m going to the New Eridu’s National Gallery and Finding', request: false, height: 434 },
  { id: 5, image: '03125.png', author: 'wordartlover', location: 'Sixth Street', avatar: 'purple', type: 'HELP', views: 1124, title: 'My Bangboo Get Kidnapped By Beautiful Woman On Business Suit!', preview: 'My Bangboo, the Mighty NonsenseBoo was kidnapped', request: true, height: 482 },
  { id: 6, image: 'a2c29.png', author: 'justiceofevent', location: 'Barnt Construction', avatar: 'yellow', type: 'INTEL', views: 1995, title: 'Belobog’s Is Correlated With Current Events That Happening In New Eridu', preview: 'Did ya remember about the current event where a big', request: false, height: 482 },
  { id: 7, image: '71c55.png', author: 'bardington', location: 'Sixth Street', avatar: 'blue', type: 'POST', views: 6543, title: 'Public Security Brutality On New Eridu', preview: 'Anyone remember about the Public Security Massacree', request: false, height: 434 },
  { id: 8, image: '91cc7.png', author: 'baronjam', location: 'Lumina Square', avatar: 'blue2', type: 'INQUIRY', views: 2365, title: 'Bangboo Dancing Event Comeback Again!', preview: 'Come see the Bangboo Dancing Event on Lumina Square', request: true, height: 434 },
];

export const asset = (file: string) => `${import.meta.env.BASE_URL}assets/${file}`;
export const articleExcerpt = 'A shiver of excitement and disbelief swept through Sixth Street this afternoon when an extraordinary sight unfolded. A creature straight out of a surreal dream materialized on the...';

export const articleDescription = articleExcerpt.replace(/the\.\.\.$/, 'the street, drawing a crowd outside the video store. The shark thiren was wearing a maid costume and looked just as surprised as everyone watching. A nearby Bangboo dropped its delivery box, and several shopkeepers rushed outside to see what was happening. Public Security arrived moments later and asked everyone to keep a safe distance. Nobody has been hurt, but the crowd is growing and the officers could use some help keeping the area clear. If you are nearby, head to Sixth Street and speak with the Pubsec team before approaching. Bring your equipment, stay alert, and help us find out what brought this unusual visitor to the neighborhood.');
