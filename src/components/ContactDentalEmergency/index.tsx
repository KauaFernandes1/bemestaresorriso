import TelephoneIcon from "../../assets/svg/contact-phone.svg";

const ContactDentalEmergency = () => {
  return (
    <div
      className="flex items-center gap-x-4 whitespace-nowrap"
    >
      <img src={TelephoneIcon} alt="" className="max-w-[64px]" />
      <div className="flex flex-col text-left">
        <span className="section-small-title text-black">Profissionais A Disposição</span>
        <span className="text-black font-bold">19 98969 2238</span>
      </div>
    </div>
  );
};
// diadsh
export default ContactDentalEmergency;
