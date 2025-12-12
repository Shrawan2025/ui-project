import Navbar from "./Navbar";
import Page1Content from "./Page1Content";

const Section1 = (props) => {
  return (
    <>
      <section className="w-full h-screen">
        <Navbar />
        <Page1Content users={props.users} intro={props.intro} tag={props.tag} color={props.color}/>
      </section>
    </>
  );
};

export default Section1;
