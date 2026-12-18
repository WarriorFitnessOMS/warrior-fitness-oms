// Gym logo with the name next to it
import logo from "../assets/logo.png";

export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      <img src={logo} alt="Warrior Fitness" className="h-14" />
      <div className="text-2xl font-extrabold italic leading-6">
        <p className="text-brand-dark">WARRIOR</p>
        <p>FITNESS</p>
      </div>
    </div>
  );
}
