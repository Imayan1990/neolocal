import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import AdminDashboard from './pages/admin-dashboard';
import ListingDetailView from './pages/listing-detail-view';
import CreateEditListing from './pages/create-edit-listing';
import SearchResults from './pages/search-results';
import UserDashboard from './pages/user-dashboard';
import LandingPage3D from './pages/3d-landing-page';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<LandingPage3D />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/listing-detail-view" element={<ListingDetailView />} />
        <Route path="/create-edit-listing" element={<CreateEditListing />} />
        <Route path="/search-results" element={<SearchResults />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/3d-landing-page" element={<LandingPage3D />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
