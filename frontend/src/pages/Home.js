// import elder_pic from "../assests/elder_pic";
// const Home = () => {
//     return (
//       <div>
//         <h1>Welcome to Elderly Care & Task Assistance App</h1>
//         <img src=/>
//       </div>
//     )
//   };
  
//   export default Home;

// const Home = () => {
//   return (
//     <div>
//       <h1>Welcome to Elderly Care & Task Assistance App</h1>
//       <img src="https://plus.unsplash.com/premium_photo-1661540895685-f0fd6969f16c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Elderly Care" style={{ width: "1000px", borderRadius: "10px",paddingLeft: "300px" }} />
//     </div>
//   );
// };

// export default Home;
import { FaTasks, FaPills, FaShoppingCart } from "react-icons/fa";

const Home = () => {
  return (
    <div style={{ fontFamily: "sans-serif", lineHeight: "1.6" }}>
      {/* Hero Section */}
      <div
        style={{
          backgroundImage:
            'url("https://plus.unsplash.com/premium_photo-1661540895685-f0fd6969f16c?q=80&w=2070&auto=format&fit=crop")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          padding: "350px 100px",
          color: "#fff",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "3rem", marginBottom: "100px" ,marginLeft:"600px",marginTop:"-300px",color:"white"}}>
          Elderly Care & Task Assistance App
        </h1>
        <p style={{ fontSize: "1.2rem", maxWidth: "800px", margin: "0 auto",marginTop:"-100px", marginLeft:"700px", color:"white" }}>
          Simplifying care for the elderly through task management, reminders, and community support.
        </p>
      </div>

     

      {/* Proposed Solution */}
      <section style={{ padding: "50px 20px", backgroundColor: "#fff" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <h2 style={{ color: "#2c3e50", marginBottom: "20px" }}>
            Proposed Solution
          </h2>
          <ul style={{ paddingLeft: "20px", color: "#333" }}>
            <li>✅ Assign daily tasks (medication reminders, grocery orders, appointments)</li>
            <li>✅ Track the completion of tasks</li>
            <li>✅ Get alerts if an elderly person misses a task</li>
            <li>✅ Allow verified volunteers to help with tasks like grocery shopping or transportation</li>
          </ul>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ backgroundColor: "#f0f9ff", padding: "50px 20px" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <h2 style={{ textAlign: "center", marginBottom: "40px", color: "#2c3e50" }}>
            Core Features
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "30px" }}>
            {/* Feature 1 */}
            <div style={{ background: "#fff", padding: "20px", borderRadius: "10px", textAlign: "center", boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }}>
              <FaTasks size={40} color="#0077b6" />
              <h3>Task Scheduling & Reminders</h3>
              <p>Family members can schedule daily tasks (medicine, doctor visits, groceries). Elderly users receive reminders.</p>
            </div>

            {/* Feature 2 */}
            <div style={{ background: "#fff", padding: "20px", borderRadius: "10px", textAlign: "center", boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }}>
              <FaPills size={40} color="#0077b6" />
              <h3>Medicine & Prescription Tracker</h3>
              <p>Track prescribed medications with dosage and timing. Get alerts for missed doses.</p>
            </div>

            {/* Feature 3 */}
            <div style={{ background: "#fff", padding: "20px", borderRadius: "10px", textAlign: "center", boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }}>
              <FaShoppingCart size={40} color="#0077b6" />
              <h3>Grocery Ordering</h3>
              <p>Elderly users can request groceries. Family members or volunteers can accept and deliver them.</p>
            </div>

            {/* Feature 4 */}
            {/* <div style={{ background: "#fff", padding: "20px", borderRadius: "10px", textAlign: "center", boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }}>
              <FaComments size={40} color="#0077b6" />
              <h3>Community Forum</h3>
              <p>A safe space for elderly users to post, interact, and build connections with others.</p>
            </div> */}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ textAlign: "center", padding: "20px", backgroundColor: "#2c3e50", color: "#fff" }}>
        <p>© {new Date().getFullYear()} Elderly Care App. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
