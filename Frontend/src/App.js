import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './Components/Auth/Login';
import Register from './Components/Auth/Register';
import UserDetails from './Components/Auth/UserDetails';
import Navbar from './Components/Navbar/Navbar';
import Home from './Components/Home/Home';
import About from './Components/About/About';
import Contact from './Components/Contact/Contact';
import Services from './Components/Services/Services';
import AddService from './Components/Services/AddService';
import MyServices from './Components/Services/MyServices';
import MyBookings from './Components/Services/MyBookings';
import BookingNotifications from './Components/Services/BookingNotifications';
import ServiceDetails from './Components/Services/ServiceDetails';
import BookingDetails from './Components/Services/BookingDetails';
import AIFloatingButton from './Components/AI/AIFloatingButton';
import AIChat from './Components/AI/AIChat';
import './styles/global.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/userDetails" element={<UserDetails />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:id" element={<ServiceDetails />} />
            <Route path="/add-service" element={<AddService />} />
            <Route path="/my-services" element={<MyServices />} />
            <Route path="/my-bookings" element={<MyBookings />} />
            <Route path="/my-bookings/:id" element={<BookingDetails />} />
            <Route path="/booking-notifications" element={<BookingNotifications />} />
            <Route path="/ai-chat" element={<AIChat />} />
          </Routes>
        </main>
        <AIFloatingButton />
      </div>
    </Router>
  );
}

export default App;
