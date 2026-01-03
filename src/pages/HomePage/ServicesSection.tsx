import SectionHeaderAndParagraph from "../../components/SectionHeaderAndParagraph";

import MedicinaImg from "../../../src/assets/images/HomePage/doctor.png";
import ImplantesImg from "../../assets/images/HomePage/implant.png";
import ProtesesImg from "../../assets/images/HomePage/protese.png";
import DentisticaImg from "../../assets/images/HomePage/dentistic.png";

const services = [
  {
    img: MedicinaImg,
    service: "Medicina",
  },
  {
    img: ImplantesImg,
    service: "Implantes",
  },
  {
    img: ProtesesImg,
    service: "Próteses",
  },
  {
    img: DentisticaImg,
    service: "Dentística",
  },
];

const ServicesSection = () => {
  return (
    <section className="section-1200 flex-col">
      {/* title */}
      <SectionHeaderAndParagraph
        category="Serviços"
        title="Serviços pensados no seu bem estar!"
        titleStyles="max-w-[425px]"
        paragraph="Integramos odontologia e medicina em soluções completas, com estrutura avançada, rigor técnico e cuidado humano em cada atendimento."
      />

      {/* cards */}
      <div
        className="mt-16 mb-14 grid grid-cols-1
        mobileXL:grid-cols-2 laptop:grid-cols-4 gap-10"
      >
        {services.map(({ img, service }) => (
          <div
            key={service}
            className="rounded-[32px] border border-[#eee]
            flex flex-col p-6 gap-y-6
            hover:shadow-lg duration-300 cursor-pointer"
          >
            {/* IMAGE CONTAINER */}
            <div className="h-[180px] rounded-[24px] overflow-hidden bg-[#F6F8FA]">
              <img
                src={img}
                alt={service}
                className="w-full h-full object-cover"
              />
            </div>

            {/* TEXT */}
            <div className="flex flex-col items-center text-center gap-y-2">
              <h3 className="text-lg font-semibold">{service}</h3>
              <p className="text-violet-dark/60 text-base">
                Disponível
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
