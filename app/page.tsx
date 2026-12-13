import { Contact, Demos, Footer, Header, Hero, Hire, Process, Services, Stack } from "@/components/sections";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Demos />
        <Stack />
        <Process />
        <Hire />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
