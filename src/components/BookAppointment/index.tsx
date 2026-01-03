import FormBookAppointment from "../FormBookAppointment";
import MapImg from "../../assets/images/HomePage/MapImg.png";
import {HouseSimple} from "phosphor-react"



const BookAppointment = () => {
  return (
    <section
      className="max-w-[1200px] w-full mx-auto flex flex-col gap-y-32 items-center
      laptop:flex-row laptop:justify-between laptop:items-stretch gap-x-20"
    >
      {/* left content - maps address */}
      <div className="relative order-1 laptop:order-[0]">
        {/* maps */}
        <div className="max-w-[550px] h-full">
          <img
            src={MapImg}
            alt="35 West Dental Street California 1004"
            className="w-full h-full object-cover rounded-[3rem]"
          />
        </div>

        {/* address */}
        <div
          className="flex flex-col gap-y-3 text-center mobileM:flex-row
          mobileM:text-left items-center gap-x-7 p-6 bg-white
          rounded-[2rem] absolute bottom-7 left-7 right-7 shadow-sm"
        >
          <div className="bg-gradient-to-r from-[#6BCF4A] via-[#4CAF50] to-[#2E7D32] p-3 rounded-lg text-white">
            <HouseSimple size={36}/>
          </div>
          <p className="max-w-[288px] text-lg font-bold text-violet-dark">
            Avenida Luiz Gonzaga Do Nascimento, 1255 - Monte Mor
          </p>
        </div>
      </div>

      {/*  right content - titles, form... */}
      <div>
        {/* top content - titles... */}
        <div className="text-center laptop:text-left">
          <span id="book-appointment" className="section-small-title text-[#4CAF50]">
            Cadastro
          </span>
          <h2 className="mt-4 mb-6">Faça contato através do formulário</h2>
          <p className="max-w-[620px] mx-auto laptop:mx-0">
            Envie-nos seus dados para que possamos entrar em contato. Dados tratados e assegurados conforme LGPD
          </p>
        </div>

        {/* form to book an appointment */}
        <FormBookAppointment addStylesToForm="mt-12" />
      </div>
    </section>
  );
};

export default BookAppointment;
