/** menu: six drinks and plates as framed cards in one row that travels sideways while the section holds (animation: scene:menu-track) */
export default function Menu() {
  return (
    <section id="menu" data-8b-section="menu" aria-labelledby="menu-title">
      <div className="menu__stage">
        <div className="menu__head">
          <h2 className="m-text-4" id="menu-title">Behind the long bar</h2>
          <p className="m-text">Cocktails named after the machines that taught us to lose gracefully, beer from four streets away and food that fits in one hand.</p>
        </div>
        <div className="menu__viewport">
          <ul className="menu__track" data-8b-items=":scope > li">
            <li className="menu__item">
              <figure className="m-frame-5 menu__card">
                <img className="m-frame__img" src="https://images.unsplash.com/photo-1713539042291-6530b8395758?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y29sb3JmdWwlMjBjb2NrdGFpbCUyMGdsYXNzJTIwZGFya3xlbnwxfDB8fHwxNzkxNDc0NzU3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=910&amp;q=60" alt="A tumbler of red cocktail over ice, lit pink" width="6000" height="4000" loading="lazy" />
                <figcaption className="m-frame__tab m-frame__tab--corner menu__tab">
                  <span className="m-text-5">Extra Life</span>
                  <span className="m-text-2">Gin, pink grapefruit, lime and soda · £9</span>
                </figcaption>
              </figure>
            </li>
            <li className="menu__item">
              <figure className="m-frame-5 menu__card">
                <img className="m-frame__img" src="https://images.unsplash.com/photo-1552292511-75e06ec9a7bf?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y29sb3JmdWwlMjBjb2NrdGFpbCUyMGdsYXNzJTIwZGFya3xlbnwxfDB8fHwxNzkxNDc0NzU3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=910&amp;q=60" alt="Two stemmed glasses of green cocktail under green neon" width="6008" height="4008" loading="lazy" />
                <figcaption className="m-frame__tab m-frame__tab--corner menu__tab">
                  <span className="m-text-5">Green Screen</span>
                  <span className="m-text-2">Melon, vodka, lime and a splash of fizz · £9.50</span>
                </figcaption>
              </figure>
            </li>
            <li className="menu__item">
              <figure className="m-frame-5 menu__card">
                <img className="m-frame__img" src="https://images.unsplash.com/photo-1748674748882-b2622d33c43e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y29sb3JmdWwlMjBjb2NrdGFpbCUyMGdsYXNzJTIwZGFya3xlbnwxfDB8fHwxNzkxNDc0NzU3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=910&amp;q=60" alt="Three garnished cocktails in a row on a bar" width="6023" height="4015" loading="lazy" />
                <figcaption className="m-frame__tab m-frame__tab--corner menu__tab">
                  <span className="m-text-5">Bonus Round</span>
                  <span className="m-text-2">Three small sours for the table · £18</span>
                </figcaption>
              </figure>
            </li>
            <li className="menu__item">
              <figure className="m-frame-5 menu__card">
                <img className="m-frame__img" src="https://images.unsplash.com/photo-1687771454203-97d0b08bbeb2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Y3JhZnQlMjBiZWVyJTIwZ2xhc3MlMjBiYXJ8ZW58MXwwfHx8MTc5MTQ3NDc1OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=910&amp;q=60" alt="A flight of five small beers from pale to dark" width="7340" height="4896" loading="lazy" />
                <figcaption className="m-frame__tab m-frame__tab--corner menu__tab">
                  <span className="m-text-5">Four-street flight</span>
                  <span className="m-text-2">Five thirds from a brewery round the corner · £10</span>
                </figcaption>
              </figure>
            </li>
            <li className="menu__item">
              <figure className="m-frame-5 menu__card">
                <img className="m-frame__img" src="https://images.unsplash.com/photo-1641246630320-60d6a3b0b328?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8aG90JTIwZG9nJTIwZnJpZXN8ZW58MXwwfHx8MTc5MTQ3NDc2MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=810&amp;q=60" alt="A hot dog with toppings in a paper basket beside a soda" width="8448" height="6336" loading="lazy" />
                <figcaption className="m-frame__tab m-frame__tab--corner menu__tab">
                  <span className="m-text-5">Midnight dog</span>
                  <span className="m-text-2">Beef frank, pickled onion, mustard · £8</span>
                </figcaption>
              </figure>
            </li>
            <li className="menu__item">
              <figure className="m-frame-5 menu__card">
                <img className="m-frame__img" src="https://images.unsplash.com/photo-1672856398893-2fb52d807874?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cGl6emElMjBzbGljZSUyMGRhcmt8ZW58MXwwfHx8MTc5MTQ3NDc2MXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=910&amp;q=60" alt="A slice of pizza lifted from the tray" width="4176" height="2784" loading="lazy" />
                <figcaption className="m-frame__tab m-frame__tab--corner menu__tab">
                  <span className="m-text-5">Square slice</span>
                  <span className="m-text-2">Deep-pan pepperoni, hot honey · £5</span>
                </figcaption>
              </figure>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
