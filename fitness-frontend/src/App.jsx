// import './App.css'
import { Box, Button } from "@mui/material"
import { useContext, useEffect, useState } from "react"
import { AuthContext } from "react-oauth2-code-pkce"
import { useDispatch } from "react-redux";
import { BrowserRouter as Router, Navigate, Route, Routes } from "react-router"
import { logout, setCredentials } from "./store/authSlice";
import ActivityForm from "./components/ActivityForm";
import ActivityList from "./components/ActivityList";
import ActivityDetail from "./components/ActivityDetail";
import { authConfig } from "./authConfig";

const ActivitiesPage = () => {
  return (
    <Box sx={{ p: 2, border: '1px dashed grey' }}>
      <ActivityForm onActivityAdded={() => window.location.reload()} />
      <ActivityList />
    </Box>
  );
}

function App() {
  
  const { token, tokenData, logIn, logOut } = useContext(AuthContext);
  const dispatch = useDispatch();
  const [authReady, setAuthReady] = useState(false);


  useEffect(() => {
    if (token) {
      dispatch(setCredentials({ token, user: tokenData }));
      setAuthReady(true);
    }
  }, [token, tokenData, dispatch]);

  const handleLogin = () => {
    logIn({
      prompt: "login"
    });
  };

  const handleLogout = () => {
  dispatch(logout());
  localStorage.clear();
  sessionStorage.clear();

  window.location.href = authConfig.logoutUrl;
};

  return (
    <Router>
      {!token ? (
        <Box sx={{ display: "flex", gap: 2}}>
          <Button variant="contained" onClick={handleLogin}>
            LOGIN 
          </Button>

        </Box>
      ) : (
        <div>
          <Box component="section" sx={{ p: 2, border: '1px dashed grey'}}>
            <Box sx={{ mb: 2, p: 2, border: "1px solid #ccc", borderRadius: 2, display:"flex", justifyContent:"space-between", alignItems:"flex-start"}}>
              <Box>
                <h3>Welcome, {tokenData?.given_name} {tokenData?.family_name}</h3>
              </Box>
              <Button variant="contained"  onClick={handleLogout}>
              LOGOUT
            </Button>
          </Box>
          
            <Routes>
              <Route path="/activities" element={<ActivitiesPage />} />
              <Route path="/activities/:id" element={<ActivityDetail />} />
              <Route
                path="/"
                element={
                  token ? (
                    <Navigate to="/activities" replace />
                  ) : (
                    <div>Welcome! Please login</div>
                  )
                }
              />
            </Routes>

          </Box>
        </div>
      )}
    </Router>
  );
}

export default App;