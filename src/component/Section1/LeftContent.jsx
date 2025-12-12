import { RiArrowRightUpLine } from "react-icons/ri";

const LeftContent = () => {
  return (
    <div className="h-full w-1/4 flex flex-col mt-12 justify-between">
      <div className="p-6">
        <h3 className="text-4xl font-bold">
          Prospective <br />
          <span className="text-gray-400">customer</span>
          <br />
          segmentation
        </h3>
        <p className="text-left  font-medium pr-13 text-gray-400 mt-7">Depending on customer satisfaction and access to banking products, potential target audience can be divided into three groups</p>
      </div>
      <div className="text-5xl py-20 px-5">
        <RiArrowRightUpLine />
      </div>
    </div>
  );
};

export default LeftContent;
