import React from "react";
import InfoCarousel from "../../components/customs/infoCarousel";

const page = () => {
  const images = ["/web.jpg", "/web2.jpg"];
  return (
    <>
      {/* UPDATE INFORMATION */}
      <section className="h-screen container bg-gray-100 pt-16 ">
        <div className="w-auto bg-white aspect-[3/1] md:rounded-xl 2xl:mx-2 ">
          <InfoCarousel />
        </div>
      </section>
      <section className="h-screen "></section>
    </>
  );
};

export default page;
