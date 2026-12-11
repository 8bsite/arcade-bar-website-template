import Nav from '@/components/sections/Nav';
import Floor from '@/components/sections/Floor';
import Week from '@/components/sections/Week';
import Crew from '@/components/sections/Crew';
import League from '@/components/sections/League';
import Rules from '@/components/sections/Rules';
import Play from '@/components/sections/Play';
import Hire from '@/components/sections/Hire';
import Menu from '@/components/sections/Menu';
import Reviews from '@/components/sections/Reviews';
import Visit from '@/components/sections/Visit';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main id="main">
        <Floor />
        <Week />
        <Crew />
        <League />
        <Rules />
        <Play />
        <Hire />
        <Menu />
        <Reviews />
        <Visit />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
