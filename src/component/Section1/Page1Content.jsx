import LeftContent from "./LeftContent";
import RightContent from "./RightContent";

const Page1Content = (props) => {
  return (
    <div className="container mx-auto px-13 py-4  h-[90vh] flex items-center">
      <LeftContent />
      <RightContent users={props.users} intro={props.intro} tag={props.tag} color={props.color} />
    </div>
  );
};

export default Page1Content;
