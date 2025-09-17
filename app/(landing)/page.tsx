import React from "react";
import InfoCarousel from "../../components/customs/infoCarousel";
import Card from "@/components/customs/card";
import Container from "@/components/customs/container";

const page = () => {
  const images = ["/web.jpg", "/web2.jpg"];
  return (
    <>
      {/* UPDATE INFORMATION */}
      <section className="h-auto  container pt-16 ">
        <div className="w-auto bg-white aspect-[3/1] md:rounded-xl  ">
          <InfoCarousel />
        </div>
      </section>
      <section className="h-screen container">
        <Container title="Berita">
          <Card
            title="React 19 Segera Rilis dengan Fitur Baru"
            imageUrl="/galery.png"
            date="17 agustus"
          />
          <Card
            title="React 19 Segera Rilis dengan Fitur Baru"
            imageUrl="/galery.png"
            date="17 agustus"
          />
          <Card
            title="Tips & Trik Tailwind CSS untuk Pemula"
            imageUrl="/web.jpg"
            date="17 agustus"
          />
          <Card
            title="Mengenal Server Components di Next.js 14"
            imageUrl="/web.jpg"
            date="17 agustus"
          />
        </Container>
      </section>
    </>
  );
};

export default page;
