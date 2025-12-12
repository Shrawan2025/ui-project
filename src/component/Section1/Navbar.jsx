import { PiArrowBendDownRightFill } from "react-icons/pi";

const Navbar = () => {
  return (
    <div className="flex container mx-auto items-center justify-between py-8 px-18">
        <h4 className="bg-black text-white px-6 py-2 rounded-full uppercase">Target Audience</h4>
        <button className="flex gap-2 bg-gray-200 rounded-full text-sm tracking-widest uppercase px-6 py-2"> <span className="mt-1"><PiArrowBendDownRightFill /></span>Digital Banking Platform</button>
    </div>
  )
}

export default Navbar