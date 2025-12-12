import Section1 from "./component/Section1/Section1";
import Section2 from "./component/Section2/Section2";

const App = () => {
  const users = [
    {
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      color:'blue',
      intro:
        "Prime customers, that have access to bank credit and are satisfied with the current product",
      tag: "Satisfied",
    },
    {
      img: "https://images.unsplash.com/photo-1584313587061-71fa9a9dcbc8?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      color:'red',
      intro:
        "Prime customers, that have access to bank credit and are not satisfied with the current service",
      tag: "Underserved",
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1731355868248-334b5698fe48?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      color:'orange',
      intro:
        "Customers from near-prime and sub-prime segments with no access to bank credit",
      tag: "Nobanked",
    },
    {
      img: "https://images.unsplash.com/photo-1537796903476-0e41057d90d4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      color:'green',
      intro:
        "Customers from near-prime and sub-prime segments with no access to bank credit",
      tag: "Underbanked",
    },
    {
      img: "https://images.unsplash.com/photo-1483389127117-b6a2102724ae?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      color:'pink',
      intro:
        "Customers from near-prime and sub-prime segments with no access to bank credit",
      tag: "Lowbanked",
    },
  ];
  return (
    <>
      <Section1 users={users} intro={users} tag={users.tag} color={users.color}/>
      <Section2 />
    </>
  );
};

export default App;
