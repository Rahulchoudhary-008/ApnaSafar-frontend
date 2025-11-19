import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Homescreen from '../Screens/Homescreen';

function Navigation() {
  return (
    <Router>
      <Routes>

        <Route path="/" element={<Homescreen/>} />
        
      </Routes>
    </Router>
  );
}

export default Navigation;
