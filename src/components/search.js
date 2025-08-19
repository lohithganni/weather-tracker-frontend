import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Weather from "./weather";
import "bootstrap/dist/css/bootstrap.min.css";

const Search = () => {
  const [location, setLocation] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [isLogin, setIsLogin] = useState(false);

  const checkJWTCookie = () => {
    const cookies = document.cookie.split(";");
    return cookies.some((cookie) => cookie.trim().startsWith("jwt="));
  };

  const fetchUserData = async () => {
    if(checkJWTCookie()){
      console.log("jwt is present")
    }
    try {
      // Always check authentication status, regardless of current isLogin state
      const userData = await fetch(
        "https://nimbustracker.onrender.com/api/user",
        {
          method: "GET",
          credentials: "include", // Include cookies in the request
        }
      );

      if (userData.ok) {
        const data = await userData.json();
        setIsLogin(true);
        console.log("User data fetched successfully:", data);
        return data; // Return user data if needed
      } else {
        // User not authenticated
        setIsLogin(false);
        console.log("User not authenticated");
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
      setIsLogin(false);
    }
  };
  const fetchLocationFromIp = async () => {
    try {
      const locationRes = await fetch(`http://ip-api.com/json/`);
      if (!locationRes.ok) {
        throw new Error(
          `Failed to fetch location data: ${locationRes.statusText}`
        );
      }
      const locationData = await locationRes.json();
      setLocation(`${locationData.city}, ${locationData.country}`);
    } catch (error) {
      console.error("Error fetching location by IP:", error);
    }
  };
  useEffect(() => {
    fetchUserData();
    fetchLocationFromIp();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Search query:", inputValue);
    setLocation(inputValue);
  };

  return (
    <div className="container">
      <div className="container">
        <form className="form-inline" onSubmit={handleSearch}>
          <div className="searchbar my-2">
            <div className="form-group mb-2 mx-2">
              <input
                type="text"
                className="form-control"
                id="search"
                placeholder="Search..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary mb-2">
              Search
            </button>
          </div>
        </form>
      </div>
      {location && <Weather location={location} isLogin={isLogin} />}
    </div>
  );
};

export default Search;
