import BookingForm from '@/components/ui/BookingForm';

/** contact: address, opening hours, phone and email beside a photo, and a booth booking form */
export default function Visit() {
  return (
    <section id="visit" data-8b-section="contact" aria-labelledby="visit-title">
      <div className="visit__grid">
        <div className="visit__info">
          <h2 className="m-text-4" id="visit-title">Find the green-lit arches</h2>
          <p className="m-text">1 Example Mews, Glasgow G3 0ZZ. Five minutes from Partick station; follow the green glow under the railway.</p>
          <dl className="visit__hours" data-8b-items=":scope > div">
            <div>
              <dt className="m-text-2">Monday to Wednesday</dt>
              <dd className="m-text">5pm – midnight</dd>
            </div>
            <div>
              <dt className="m-text-2">Thursday</dt>
              <dd className="m-text">5pm – 2am · league night</dd>
            </div>
            <div>
              <dt className="m-text-2">Friday and Saturday</dt>
              <dd className="m-text">2pm – 2am</dd>
            </div>
            <div>
              <dt className="m-text-2">Sunday</dt>
              <dd className="m-text">2pm – 11pm · families till 7</dd>
            </div>
          </dl>
          <p className="visit__contact">
            <a data-8b-placeholder="phone" className="m-link" href="tel:+441410000000">0141 000 0000</a>
            <a data-8b-placeholder="email" className="m-link" href="mailto:hello@quarter-moon.example">hello@quarter-moon.example</a>
          </p>
        </div>
        <figure className="m-frame-2 visit__photo">
          <img className="m-frame__img" src="https://images.unsplash.com/photo-1654257757926-85e829c7dd00?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8bmVvbiUyMHNpZ24lMjBzdHJlZXQlMjBuaWdodHxlbnwxfDF8fHwxNzkxNDc0NzY0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" alt="A building lit green at night with a glowing bar sign" width="3456" height="5184" loading="lazy" />
          {" "}
          <figcaption className="m-frame__tab m-text-5" data-8b-motion="tabdrop">Under the railway</figcaption>
        </figure>
        <BookingForm />
      </div>
    </section>
  );
}
