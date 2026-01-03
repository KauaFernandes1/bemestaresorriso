import YoungAsianFemaleDentistImg from "../../assets/images/HomePage/young-dentist.png";

import {CheckCircle} from "phosphor-react";

const ExpertsInDental = () => {
  return (
    <section
      className="section-1200 justify-center
      tablet:justify-between items-center gap-x-16"
    >
      {/* left content */}
      <div className="flex flex-col gap-y-8">
        {/* top title, paragraph... */}
        <div className="flex flex-col text-center tablet:text-left">
          <span className="section-small-title text-black opacity-60">TRATAMENTO DE PONTA</span>
          <h2 className="max-w-[590px] mt-4 mb-6">
            Doutores qualificados para atender você
          </h2>

          {/* image display on tablet and mobile screens */}
          <div className="max-w-[550px] mt-6 mb-14 tablet:hidden rounded-lg">
            <img
              src={YoungAsianFemaleDentistImg}
              alt=""
              className="min-w-60 w-full h-auto object-cover border-b-8 rounded-lg"
            />
          </div>

          <p
            className="max-w-[510px] font-medium mx-auto tablet:mx-0"
          >
            Contamos com doutores altamente capacitados e materiais de
             excelência, garantindo precisão, segurança e qualidade emprocedimento

          </p>
        </div>

        {/* bottom list */}
        <ul
          className="flex flex-col items- tablet:items-start gap-y-4 text-violet-dark/90
        mx-auto tablet:mx-0"
        >
          <li className="flex gap-x-3 items-center whitespace-nowrap">
            <CheckCircle size={32} color="#00B81F" weight="fill"/>
            <span>Doutores Capacitados</span>
          </li>
          <li className="flex gap-x-3 items-center whitespace-nowrap">
            <CheckCircle size={32} color="#00B81F" weight="fill"/>
            <span>Materiais de qualidade</span>
          </li>
          <li className="flex gap-x-3 items-center whitespace-nowrap">
            <CheckCircle size={32} color="#00B81F" weight="fill"/>
            <span>Tratamento com cuidado</span>
          </li>
        </ul>
      </div>

      {/* right content */}
      <div className="max-w-[550px] hidden tablet:block">
        <img
          src={YoungAsianFemaleDentistImg}
          alt="Young asian female dentist"
          className="min-w-60 w-full h-auto object-cover"
        />
      </div>
    </section>
  );
};

export default ExpertsInDental;
