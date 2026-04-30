import { FaHamburger } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 md:px-12 py-4 bg-black text-white sticky top-0 z-50">
      <h1 className="text-2xl font-bold text-yellow-400">
        Kittu Bite
      </h1>

      <ul className="hidden md:flex gap-8 font-medium">
        <li><a href="#home">Home</a></li>
        <li><a href="#menu">Menu</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <FaHamburger className="md:hidden text-xl" />
    </nav>
  )
}

export default Navbar