import Header from './components/Header';
import FilterSection from './components/FilterSection';
import CompanyListings from './components/CompanyListings';

function App() {
  return (
    <div>
      <title>Find Web Designers Near You | Localists</title>
      
      <Header />
      <FilterSection />
      <CompanyListings />
    </div>
  );
}

export default App;