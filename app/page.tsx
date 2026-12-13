import { Cursor, ScrollProgress } from "@/components/fx";
import {
  Archive,
  Contact,
  Footer,
  Header,
  Hero,
  MarqueeBand,
  Process,
  Services,
  Stack,
  Stats,
  Work,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Cursor />
      <Header />
      <main>
        <Hero />
        <MarqueeBand />
        <Stats />
        <Work />
        <Archive />
        <Services />
        <Stack />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
