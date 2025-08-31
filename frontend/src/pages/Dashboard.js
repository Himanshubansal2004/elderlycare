const Dashboard = ({ user }) => {
    return <h1>Dashboard - Welcome {user ? user.name : "Guest"}</h1>;
  };
  
  export default Dashboard;
  