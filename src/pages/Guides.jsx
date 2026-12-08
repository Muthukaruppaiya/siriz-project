import { useTitle } from "../useTitle"

const GUIDE_PHOTO = {
  a: "/guides/guides3.jpg",
  b: "/guides/guides4.jpg",
}

const GUIDE_GROUPS = [
  {
    title: "Interior Design Guides",
    cards: [
      { title: "A Guide to Kids' Bedroom Interior Design", text: "Design playful, functional, and safe spaces where kids can grow and thrive.", image: GUIDE_PHOTO.a },
      { title: "Another Interior Design Guide", text: "Explore unique ideas for redesigning your space with practical and stylish solutions…", image: GUIDE_PHOTO.b },
    ],
  },
  {
    title: "Kids Room Interior Design Guides",
    cards: [
      { title: "A Guide To Kids Bedroom Interior Design", text: "Kids bedroom cannot follow the same design and decor ideas that favour the…", image: GUIDE_PHOTO.a },
      { title: "Another Interior Design Guide", text: "Explore unique ideas for redesigning your space with practical and stylish solutions…", image: GUIDE_PHOTO.b },
    ],
  },
  {
    title: "Modular Kitchen Design Guides",
    cards: [
      { title: "Modular Kitchen Design Guides", text: "Create sleek, efficient kitchens tailored for modern living.", image: GUIDE_PHOTO.a },
      { title: "Another Interior Design Guide", text: "Explore unique ideas for redesigning your space with practical and stylish solutions…", image: GUIDE_PHOTO.b },
    ],
  },
  {
    title: "Bedroom Interior Design Guides",
    cards: [
      { title: "Bedroom Interior Design Guides", text: "Transform your bedroom into a serene retreat for ultimate relaxation.", image: GUIDE_PHOTO.a },
      { title: "Another Interior Design Guide", text: "Explore unique ideas for redesigning your space with practical and stylish solutions…", image: GUIDE_PHOTO.b },
    ],
  },
  {
    title: "Living Room Interior Design Guides",
    cards: [
      { title: "Living Room Interior Design Guides", text: "Craft welcoming spaces perfect for family time and entertaining guests.", image: GUIDE_PHOTO.a },
      { title: "Another Interior Design Guide", text: "Explore unique ideas for redesigning your space with practical and stylish solutions…", image: GUIDE_PHOTO.b },
    ],
  },
  {
    title: "Study Room Interior Design Guides",
    cards: [
      { title: "Study Room Interior Design Guides", text: "Design focused, clutter-free study areas that inspire productivity.", image: GUIDE_PHOTO.b },
      { title: "Another Interior Design Guide", text: "Explore unique ideas for redesigning your space with practical and stylish solutions…", image: GUIDE_PHOTO.a },
    ],
  },
  {
    title: "Dining Room Interior Design Guides",
    cards: [
      { title: "Dining Room Interior Design Guides", text: "Enhance dining experiences with elegant, well-designed spaces.", image: GUIDE_PHOTO.b },
      { title: "Another Interior Design Guide", text: "Explore unique ideas for redesigning your space with practical and stylish solutions…", image: GUIDE_PHOTO.a },
    ],
  },
  {
    title: "Balcony Design Guides",
    cards: [
      { title: "Balcony Design Guides", text: "Convert balconies into cozy corners for leisure and relaxation.", image: GUIDE_PHOTO.a },
      { title: "Another Interior Design Guide", text: "Explore unique ideas for redesigning your space with practical and stylish solutions…", image: GUIDE_PHOTO.b },
    ],
  },
  {
    title: "Materials And Finishes",
    cards: [
      { title: "Materials And Finishes", text: "Choose premium-quality materials for durable and stylish interiors.", image: GUIDE_PHOTO.a },
      { title: "Another Interior Design Guide", text: "Explore unique ideas for redesigning your space with practical and stylish solutions…", image: GUIDE_PHOTO.b },
    ],
  },
]

export default function Guides() {
  useTitle("Guides")
  return (
    <section className="guide-page is-route" id="guides" aria-label="Guides" data-header="light">
      <div className="guide-sheet">
        <p className="guide-kicker">Guides</p>
        <h1>Home Interiors Guides</h1>
        <p className="guide-lead">
          At Siriz Interiors, we bring your dreams to life with innovative designs and unmatched quality. With international standards, we create personalized interiors that reflect your unique style.
        </p>
        <ul className="guide-tiles">
          {GUIDE_GROUPS.flatMap((group) => group.cards.map((card) => (
            <li key={`${group.title}-${card.title}`}>
              <img src={card.image} alt="" />
              <div>
                <em>{group.title}</em>
                <strong>{card.title}</strong>
                <p>{card.text}</p>
              </div>
            </li>
          )))}
        </ul>
      </div>
    </section>
  )
}
