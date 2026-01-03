import {
  Calendar  ,
  CreditCard ,
  UsersThree ,
  Heartbeat  ,
} from "phosphor-react";

const features = [
  {
    icon: Calendar,
    title: "Agendamento Eficaz",
    desc: "A prioridade é o seu tratamento, rapidez e qualidade!",
  },
  {
    icon: UsersThree ,
    title: "Toda a Família",
    desc: "Profissionais para toda a familia, atendemos todas idades",
  },
  {
    icon: CreditCard,
    title: "Parcelamento em até 12x",
    desc: "Buscamos sempre o melhor para nosso paciente, diversas formas de pagamento disponiveis",
  },
  {
    icon: Heartbeat  ,
    title: "Medicina Integrada",
    desc: "Além de cuidar da saúde bucal, cuidamos de sua saúde corporal",
  },
];

const FeaturesSection = () => {
  return (
    <section
      className="bg-[#1FCC3A] bg-opacity-20 rounded-[48px] pt-20 px-24 pb-16
      flex flex-col items-center gap-y-14"
    >
      {/* top content */}
      <div className="flex flex-col text-center mobileXL:text-left">
        <span className="section-small-title text-[#00B81F]">Vantagens</span>
        <h2 className="mt-4 mb-6">Por que a Bem-Estar&Sorriso?</h2>
        <p className="max-w-[848px]">
          Aqui na Bem-Estar&Sorriso você tem diversas vantagens, desde a avaliação até a finalização de seu tratamento. Condições de pagamento diferenciada e tratamento rápido com qualidade. 
        </p>
      </div>

      {/* bottom content */}
      <div className="grid grid-cols-1 tabletL:grid-cols-2 gap-12">
        {features.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="flex flex-col items-center text-center gap-6
            mobileXL:flex-row mobileXL:text-left"
          >
            <Icon
              size={60}
              weight="duotone"
              className="text-[#00B81F]"
            />

            <div className="flex flex-col gap-y-2">
              <h3>{title}</h3>
              <p className="tabletL:max-w-72 text-violet-dark/60">
                {desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
