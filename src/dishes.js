import bakedCustardBun from './assets/baked-custard-bun.jpg';
import beefRiceNoodleRoll from './assets/beef-rice-noodle-roll.jpg';
import charSiuBao from './assets/char-siu-bao.jpg';
import charSiuRiceNoodleRoll from './assets/char-siu-rice-noodle-roll.jpg';
import chineseSausageBun from './assets/chinese-sausage-bun.jpg';
import crabMeatDumpling from './assets/crab-meat-dumpling.jpg';
import dryFriedBeefHoFun from './assets/dry-fried-beef-ho-fun.jpg';
import durianPastry from './assets/durian-pastry.jpg';
import eggTart from './assets/egg-tart.jpg';
import friedDoughStick from './assets/fried-dough-stick.jpg';
import friedLycheeBall from './assets/fried-lychee-ball.jpg';
import friedShrimpBall from './assets/fried-shrimp-ball.jpg';
import harGow from './assets/har-gow.jpg';
import panFriedPorkBun from './assets/pan-fried-pork-bun.jpg';
import piggyLavaBun from './assets/piggy-lava-bun.jpg';
import porkLiverCongee from './assets/pork-liver-congee.jpg';
import redBeanEggYolkPastry from './assets/red-bean-egg-yolk-pastry.jpg';
import seaUrchinSquidInkDumpling from './assets/sea-urchin-squid-ink-dumpling.jpg';
import seafoodCongee from './assets/seafood-congee.jpg';
import siuMai from './assets/siu-mai.jpg';
import snowPearSweetSoup from './assets/snow-pear-sweet-soup.jpg';
import steamedChickenFeet from './assets/steamed-chicken-feet.jpg';
import steamedSpareRibs from './assets/steamed-spare-ribs.jpg';
import taroCake from './assets/taro-cake.jpg';
import taroMochiSweetSoup from './assets/taro-mochi-sweet-soup.jpg';
import turnipCake from './assets/turnip-cake.jpg';
import turtlePineappleBun from './assets/turtle-pineapple-bun.jpg';
import wokFriedBeefRiceRoll from './assets/wok-fried-beef-rice-roll.jpg';

export const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'steamed', label: 'Steamed' },
  { id: 'buns', label: 'Buns' },
  { id: 'congee-noodles', label: 'Congee and Noodles' },
  { id: 'fried', label: 'Fried' },
  { id: 'desserts', label: 'Desserts' },
];

export const DISHES = [

  {
    id: 'har-gow',
    name: 'Har Gow',
    category: 'steamed',
    featured: true,
    description: 'Whole shrimp wrapped in a thin, translucent wrapper and steamed until tender.',
    image: harGow,
    alt: 'Four har gow dumplings with translucent wrappers in a bamboo steamer, with broccoli in the center',
  },
  {
    id: 'siu-mai',
    name: 'Siu Mai',
    category: 'steamed',
    featured: true,
    description: 'Open-topped pork dumplings crowned with a whole shrimp and orange fish roe.',
    image: siuMai,
    alt: 'Four yellow siu mai, each topped with a whole shrimp and orange fish roe',
  },
  {
    id: 'sea-urchin-squid-ink-dumpling',
    name: 'Sea Urchin and Squid Ink Dumpling',
    category: 'steamed',
    description: 'A dark squid ink wrapper around a seafood filling, topped with orange sea urchin.',
    image: seaUrchinSquidInkDumpling,
    alt: 'Four dark blue squid ink dumplings topped with orange sea urchin in a wooden steamer',
  },
  {
    id: 'steamed-chicken-feet',
    name: 'Steamed Chicken Feet',
    category: 'steamed',
    description: 'Tender chicken feet steamed in a rich, savory sauce.',
    image: steamedChickenFeet,
    alt: 'Chicken feet in a glossy reddish-brown sauce, topped with diced green and red peppers',
  },
  {
    id: 'steamed-spare-ribs',
    name: 'Steamed Spare Ribs',
    category: 'steamed',
    description: 'Bite-sized pork ribs steamed with garlic and fresh chilies.',
    image: steamedSpareRibs,
    alt: 'A small bowl of steamed spare ribs with sliced red and green chilies',
  },
  {
    id: 'crab-meat-dumpling',
    name: 'Steamed Crab Meat Dumpling',
    category: 'steamed',
    description: 'Delicate dumplings filled with sweet crab meat and topped with fish roe.',
    image: crabMeatDumpling,
    alt: 'Three pink dumplings open at the top, filled with white crab meat and orange fish roe',
  },

  {
    id: 'char-siu-bao',
    name: 'Char Siu Bao',
    category: 'buns',
    description: 'Fluffy steamed buns filled with sweet and savory barbecue pork.',
    image: charSiuBao,
    alt: 'Steamed buns split open at the top to show barbecue pork, in a bamboo steamer',
  },
  {
    id: 'baked-custard-bun',
    name: 'Baked Custard Bun',
    category: 'buns',
    featured: true,
    description: 'Golden baked buns filled with smooth, sweet custard.',
    image: bakedCustardBun,
    alt: 'Three golden baked buns sprinkled with sugar',
  },
  {
    id: 'piggy-lava-bun',
    name: 'Piggy Lava Bun',
    category: 'buns',
    description: 'Piggy-shaped steamed buns filled with salted egg yolk custard that flows out when you take a bite.',
    image: piggyLavaBun,
    alt: 'Three white piggy-shaped buns with red ears and snouts in a bamboo steamer',
  },
  {
    id: 'chinese-sausage-bun',
    name: 'Chinese Sausage Bun',
    category: 'buns',
    description: 'Soft steamed buns wrapped around sweet and savory Chinese sausage.',
    image: chineseSausageBun,
    alt: 'White buns wrapped in a spiral around Chinese sausages in a bamboo steamer',
  },
  {
    id: 'turtle-pineapple-bun',
    name: 'Turtle Pineapple Bun',
    category: 'buns',
    description: 'A turtle-shaped bun with a sweet, crackly golden shell and a pineapple filling.',
    image: turtlePineappleBun,
    alt: 'A turtle-shaped bun with a crackly golden shell, a head, and little legs',
  },

  {
    id: 'beef-rice-noodle-roll',
    name: 'Beef Rice Noodle Roll',
    category: 'congee-noodles',
    description: 'Silky rice noodle sheets rolled around minced beef and served with sweet soy sauce.',
    image: beefRiceNoodleRoll,
    alt: 'Beef rice noodle rolls cut into pieces on a white plate with soy sauce',
  },
  {
    id: 'char-siu-rice-noodle-roll',
    name: 'Char Siu Rice Noodle Roll',
    category: 'congee-noodles',
    description: 'Silky rice noodle sheets rolled around barbecue pork and served with sweet soy sauce.',
    image: charSiuRiceNoodleRoll,
    alt: 'Rice noodle rolls with barbecue pork filling, served in soy sauce',
  },
  {
    id: 'seafood-congee',
    name: 'Seafood Congee',
    category: 'congee-noodles',
    description: 'Creamy rice porridge cooked with crab, shrimp, and scallions.',
    image: seafoodCongee,
    alt: 'A bowl of congee with crab and shrimp, sprinkled with scallions',
  },
  {
    id: 'pork-liver-congee',
    name: 'Pork Liver Congee',
    category: 'congee-noodles',
    description: 'Smooth rice porridge with tender slices of pork liver and scallions.',
    image: porkLiverCongee,
    alt: 'A bowl of congee with slices of pork liver and scallions',
  },
  {
    id: 'dry-fried-beef-ho-fun',
    name: 'Dry-Fried Beef Ho Fun',
    category: 'congee-noodles',
    description: 'Wide rice noodles wok-tossed with beef, bean sprouts, and scallions.',
    image: dryFriedBeefHoFun,
    alt: 'Wide rice noodles stir-fried with beef, bean sprouts, and scallions',
  },
  {
    id: 'wok-fried-beef-rice-roll',
    name: 'Wok-Fried Rice Rolls with Beef',
    category: 'congee-noodles',
    description: 'Cut rice noodle rolls stir-fried with beef, bean sprouts, and sesame seeds.',
    image: wokFriedBeefRiceRoll,
    alt: 'Pieces of rice noodle roll stir-fried with beef, bean sprouts, and sesame seeds',
  },

  {
    id: 'turnip-cake',
    name: 'Turnip Cake',
    category: 'fried',
    description: 'Savory radish cake pan-fried until crisp on the outside and soft inside.',
    image: turnipCake,
    alt: 'Three slices of pan-fried turnip cake with a golden crust, served with chili sauce',
  },
  {
    id: 'pan-fried-pork-bun',
    name: 'Pan-Fried Pork Bun',
    category: 'fried',
    description: 'Juicy pork-filled buns pan-fried until the bottoms are crisp, topped with sesame seeds and scallions.',
    image: panFriedPorkBun,
    alt: 'Four pan-fried pork buns topped with sesame seeds and scallions',
  },
  {
    id: 'taro-cake',
    name: 'Taro Cake',
    category: 'fried',
    description: 'Savory taro cake pan-fried until golden and crisp.',
    image: taroCake,
    alt: 'Three squares of pan-fried taro cake with a golden crust',
  },
  {
    id: 'fried-shrimp-ball',
    name: 'Fried Shrimp Ball',
    category: 'fried',
    description: 'Bouncy shrimp balls fried until crisp and golden.',
    image: friedShrimpBall,
    alt: 'Four golden fried shrimp balls dotted with green peas',
  },
  {
    id: 'fried-dough-stick',
    name: 'Fried Dough Stick',
    category: 'fried',
    description: 'Light, crispy fried dough, perfect for dipping into congee.',
    image: friedDoughStick,
    alt: 'Two long golden fried dough sticks on a white plate',
  },

  {
    id: 'egg-tart',
    name: 'Egg Tart',
    category: 'desserts',
    description: 'Flaky pastry shells filled with silky egg custard.',
    image: eggTart,
    alt: 'Rows of egg tarts with flaky crusts and glossy yellow custard',
  },
  {
    id: 'durian-pastry',
    name: 'Durian Pastry',
    category: 'desserts',
    description: 'A flaky pastry shaped like a little handbag, filled with creamy durian.',
    image: durianPastry,
    alt: 'Four flaky pastries shaped like small handbags with black handles',
  },
  {
    id: 'snow-pear-sweet-soup',
    name: 'Snow Pear Sweet Soup',
    category: 'desserts',
    description: 'Pear gently simmered with snow fungus and lily bulbs into a light, soothing soup.',
    image: snowPearSweetSoup,
    alt: 'A bowl of clear sweet soup with a simmered pear, snow fungus, and lily bulbs',
  },
  {
    id: 'taro-mochi-sweet-soup',
    name: 'Taro and Mochi Sweet Soup',
    category: 'desserts',
    description: 'Smooth purple taro paste and chewy glutinous rice balls in a creamy sweet soup, sprinkled with osmanthus.',
    image: taroMochiSweetSoup,
    alt: 'Purple taro paste and small white glutinous rice balls topped with osmanthus in a creamy sweet soup',
  },
  {
    id: 'fried-lychee-ball',
    name: 'Fried Lychee Ball',
    category: 'desserts',
    description: 'A crispy fried ball filled with lychee fruit, with a bright red, bumpy coating made to look like a fresh lychee.',
    image: friedLycheeBall,
    alt: 'Three bright red, bumpy balls that look like fresh lychees',
  },
  {
    id: 'red-bean-egg-yolk-pastry',
    name: 'Red Bean and Egg Yolk Pastry',
    category: 'desserts',
    description: 'Flaky layered pastry filled with red bean paste and a whole salted egg yolk.',
    image: redBeanEggYolkPastry,
    alt: 'Golden pastries topped with sesame seeds, cut open to show red bean paste and egg yolk',
  },
];