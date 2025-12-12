import { FaArrowRight } from "react-icons/fa";

const RightCard = (props) => {
  return (
    <div className="w-65 shrink-0 h-full overflow-hidden rounded-4xl relative">
      <img
        className="h-full w-full object-cover"
        src={props.img}
        alt=""
      />
      <div className="absolute  h-full w-full top-0 left-0 flex flex-col justify-between p-8">
        <h2 className="h-10 w-10 rounded-full text-2xl font-semibold bg-white flex items-center justify-center">{props.id + 1}</h2>
        <div>
          <p className="text-left text-lg leading-relaxed  text-white">
            {props.intro}
          </p>
          <div className="flex items-center justify-between mt-14">
            <button style={{backgroundColor: props.color}} className=" font-medium text-white px-5 py-1 rounded-full">{props.tag}</button>
            <button style={{backgroundColor: props.color}} className=" text-white px-2 py-1 rounded-full">
              <FaArrowRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RightCard;
