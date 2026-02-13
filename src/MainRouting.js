import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
// import Home from './pages/Home';
import LandingPage from './pages/LandingPage';
import Home from './pages/Home';
import About from './pages/About';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import UserDashboard from './pages/UserDashboard';
import Vehicles from './pages/Vehicles';
import VehicleDetail from './pages/VehicleDetail';
import ProtectedRoute from './components/ProtectedRoute';
import Header from './components/Header';
import Footer from './components/Footer';

const MainRouting = () => {
  return (
    <Router>
      {/* Hide Header on dashboard pages */}
      <Route
        render={({ location }) => {
          const path = location.pathname;
          const hideHeader = path.startsWith('/admin') || path.startsWith('/user-dashboard');
          return !hideHeader && <Header />;
        }}
      />
      <Switch>
        <Route exact path="/" component={LandingPage} />
        <Route path="/home" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/login" component={Login} />
        <Route path="/register" component={Register} />
        <ProtectedRoute path="/admin" component={AdminDashboard} />
        <ProtectedRoute path="/user-dashboard" component={UserDashboard} />
        <Route path="/booking-details" component={require('./pages/BookingDetails').default} />
        <Route path="/vehicles" component={Vehicles} />
        <Route path="/vehicle/:id" component={VehicleDetail} />
      </Switch>
      <Footer />
    </Router>
  );
};

export default MainRouting;
