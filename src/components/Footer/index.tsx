import { Link } from "react-router-dom";
import {
  Phone,
  Clock,
  MapPin,
  FacebookLogo,
  InstagramLogo,
  TwitterLogo,
} from "phosphor-react";

import DentalistLogo from "../../assets/svg/dentalist.svg";

const Footer = () => {
  return (
    <footer className="mt-36 bg-gradient-to-r from-[#6BCF4A] via-[#4CAF50] to-[#2E7D32] text-white pb-7 pt-24 px-5">
      <div className="max-w-screen-laptopM w-full mx-auto flex flex-col">
        {/* TOP */}
        <div
          className="flex flex-col items-center gap-y-12 gap-x-8 text-center 
          tablet:flex-row tablet:justify-between tablet:items-start
          tablet:text-left"
        >
          {/* Logo + descrição */}
          <div className="flex flex-col items-center tablet:items-start">
            <Link to="/dental-landing-page">
              <img
                src={DentalistLogo}
                alt="Dentalist"
                className="w-[152px] bg-white border-8 rounded-md"
              />
            </Link>

            <p className="text-white/70 mt-6 mb-8 max-w-[520px]">
              Saúde preventiva com qualidade e preço justo.
            </p>

            {/* Social */}
            <div className="flex gap-x-4">
              {[FacebookLogo, InstagramLogo, TwitterLogo].map((Icon, i) => (
                <div
                  key={i}
                  className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center cursor-pointer hover:bg-white/25 duration-300"
                >
                  <Icon size={24} weight="fill" />
                </div>
              ))}
            </div>
          </div>

          {/* CONTATO */}
          <ul className="flex flex-col gap-y-6 font-bold text-base laptop:text-lg">
            <li className="uppercase text-black/60">Contato e Informações</li>

            {/* Telefone */}
            <li className="flex items-center gap-x-6 justify-center tablet:justify-start">
              <div className="hidden tablet:flex w-14 h-14 rounded-xl bg-white/15 items-center justify-center">
                <Phone size={28} weight="bold" />
              </div>
              <div>
                <span className="block text-black/60 text-sm">Telefone</span>
                <span>19 98969 2238</span>
              </div>
            </li>

            {/* Horário */}
            <li className="flex items-center gap-x-6 justify-center tablet:justify-start">
              <div className="hidden tablet:flex w-14 h-14 rounded-xl bg-white/15 items-center justify-center">
                <Clock size={28} weight="bold" />
              </div>
              <div>
                <span className="block text-black/60 text-sm">Aberto</span>
                <span>9:00 às 19:00</span>
              </div>
            </li>

            {/* Endereço */}
            <li className="flex items-center gap-x-6 justify-center tablet:justify-start">
              <div className="hidden tablet:flex w-14 h-14 rounded-xl bg-white/15 items-center justify-center">
                <MapPin size={28} weight="bold" />
              </div>
              <div>
                <span className="block text-black/60 text-sm">Endereço</span>
                <span className="whitespace-normal">
                  Av. Luiz Gonzaga do Nascimento, 1255 — Monte Mor
                </span>
              </div>
            </li>
          </ul>
        </div>

        {/* BOTTOM */}
        <div className="mt-28 flex flex-col gap-y-4 tablet:flex-row tablet:justify-between text-center tablet:text-left">
          <p className="text-white/70">
            © BemEstar & Sorriso. Todos os direitos reservados.
          </p>

          <div className="flex gap-x-16 justify-center">
            <span className="cursor-pointer hover:opacity-80">
              Termos de uso
            </span>
            <span className="cursor-pointer hover:opacity-80">
              Políticas & Privacidade
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
