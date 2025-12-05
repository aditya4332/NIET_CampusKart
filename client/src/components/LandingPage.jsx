




import React from "react";
import collegeMarket from "../assets/bg.jpg"; 

const LandingPage = () => {
  const styles = {
    container: {
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      minHeight: "10vh",
      padding: "60px",
      background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)", // gradient bg
      color: "white",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    },
    left: {
      flex: 1,
      paddingRight: "40px",
    },
    headline: {
      fontSize: "48px",
      fontWeight: "700",
      marginBottom: "20px",
    },
    subHeadline: {
      fontSize: "22px",
      marginBottom: "30px",
      color: "#00d9ff",
    },
    description: {
      fontSize: "18px",
      marginBottom: "30px",
      lineHeight: "1.6",
      color: "#ddd",
    },
    list: {
      marginBottom: "30px",
      paddingLeft: "20px",
    },
    listItem: {
      fontSize: "18px",
      marginBottom: "10px",
      color: "#eee",
    },
    button: {
      backgroundColor: "#00d9ff",
      color: "#0f2027",
      border: "none",
      borderRadius: "8px",
      padding: "15px 30px",
      fontSize: "18px",
      fontWeight: "600",
      cursor: "pointer",
      transition: "0.3s",
      textDecoration: "none",
      display: "inline-block",
      marginRight: "15px",
    },
    right: {
      flex: 1,
      display: "flex",
      justifyContent: "center",
    },
    mockup: {
      maxWidth: "100%",
      height: "auto",
      borderRadius: "15px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
    },
    footer: {
      marginTop: "40px",
      fontSize: "14px",
      color: "#bbb",
    },
  };

  return (
    <div style={styles.container}>
      {/* Left Section */}
      <div style={styles.left}>
        <h1 style={styles.headline}>College  Hostel Marketplace</h1>
        <h3 style={styles.subHeadline}>
          Buy & Sell Items You Don’t Use – Save Money & Reduce Waste
        </h3>
        <p style={styles.description}>
          From books and electronics to hostel essentials, make your items
          useful to someone else while saving money and contributing to a
          sustainable campus life.
        </p>

        <ul style={styles.list}>
          <li style={styles.listItem}>
            Buy and sell second-hand books, lab kits, and electronics.
          </li>
          <li style={styles.listItem}>
            List items you no longer use and find buyers in your college.
          </li>
          <li style={styles.listItem}>
            Safe and secure transactions with registered college accounts.
          </li>
          <li style={styles.listItem}>
            Simple, easy-to-use interface for students.
          </li>
        </ul>

        <a href="/signup" style={styles.button}>
          Sign Up
        </a>

        <a href="/login" style={styles.button}>
          Log in
        </a>
        <a href="/marketplace" style={styles.button}>
          Go to Marketplace
        </a>

        <footer style={styles.footer}>
          <p>Developed by: Aditya Singh</p>
          <p>Email: adityaxtm25@gmail.com</p>

          <a href="https://www.linkedin.com/in/adityasingh7345/" style={{color: "white"}}>Linkdin</a>
        </footer>
      </div>

      {/* Right Section */}
      <div style={styles.right}>
        <img
          src={collegeMarket}
          alt="College Marketplace"
          style={styles.mockup}
        />
      </div>
    </div>
  );
};

export default LandingPage;


