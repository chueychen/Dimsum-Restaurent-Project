import { DISHES } from './dishes';
import './BigFour.css';

const BIG_FOUR = [
  {
    id: 'har-gow',
    story: 'Often called the queen of dim sum, har gow is the signature dish at many restaurants. Its glistening, translucent wrapper hides a generous filling of fresh shrimp. A proper har gow is just the right size to eat in one bite. The wrapper should be as thin as possible, yet strong enough to hold the filling without tearing. Eat it the moment it arrives, while it is still steaming hot, to enjoy the shrimp at its freshest. To judge a chef\'s skill, count the pleats. Tradition calls for at least seven, and more than ten is the mark of a true master.',
  },
  {
    id: 'siu-mai',
    story: 'On the Cantonese morning tea menu, siu mai is the second brother, ranked just below har gow. To make it, egg, water and flour are mixed and rolled into thin wrappers. A filling of pork, shrimp and shiitake mushroom is placed in the center, and the wrapper is pinched into the shape of a pomegranate blossom. After fifteen minutes over high heat, the soft, delicate wrapper holds a juicy filling of lean and fatty pork, tender on the outside and springy within.',
  },
  {
    id: 'char-siu-bao',
    story: 'As the name suggests, char siu bao is a bun filled with char siu, Cantonese barbecued pork. The dough is a specially refined leavened dough, and the filling is diced, seasoned pork with a balance of lean and fat. The bun is shaped like a birdcage. As it steams, the top splits open naturally like a blooming flower, revealing the filling as the aroma of barbecued pork drifts out. Unlike an ordinary bun, it pairs the sweetness of the pork with an incredibly soft, fluffy dough, making every bite deeply satisfying.',
  },
  {
    id: 'egg-tart',
    story: 'The most iconic Cantonese egg tart is the puff pastry version, and making a true one is no easy task. The pastry is folded again and again until it reaches as many as 192 layers. Fresh from the oven, it has a crisp, flaky shell around a sweet, silky custard. The buttery crust crackles with every bite, and the rich taste of egg lingers long after.',
  },
];

function BigFour() {
  return (
    <div className="big-four">
      <section className="big-four__intro">
        <h1 className="big-four__title">The Big Four of Dim Sum</h1>
        <p className="big-four__text">
          As early as the 1930s and 1940s, Cantonese tea houses were already talking about the
          "Big Four" of dim sum: har gow, siu mai, char siu bao and egg tarts. Having stood the
          test of time, these four are still the stars of every Cantonese tea house today.
        </p>
      </section>

      <div className="big-four__list">
        {BIG_FOUR.map((item) => {
          const dish = DISHES.find((entry) => entry.id === item.id);

          return (
            <article className="big-four__dish" key={item.id}>
              <img className="big-four__image" src={dish.image} alt={dish.alt} />
              <div className="big-four__dish-text">
                <h2 className="big-four__dish-name">{dish.name}</h2>
                <p className="big-four__story">{item.story}</p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export default BigFour;