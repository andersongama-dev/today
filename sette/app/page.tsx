import Cta from "@/components/cta";
import Footer from "@/components/footer";
import Form from "@/components/form";
import Header from "@/components/header";
import Hero from "@/components/hero";
import Info from "@/components/info";
import Ingressos from "@/components/ingressos";
import Lineup from "@/components/lineup";

export default function Home() {
  return (
    <div>
      <Header />
      <div>
        <Hero />
        <Ingressos />
        <Form />
        <Lineup />
        <Info />
        <Cta />
        <Footer />
      </div>
    </div>
  );
}
