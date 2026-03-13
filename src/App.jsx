import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import ImmuneSystem from './components/ImmuneSystem';
import FreedomFund from './components/FreedomFund';
import SmartSplit from './components/SmartSplit';
import PhilosophyOnboarding from './components/PhilosophyOnboarding';
import SubscriptionManagement from './components/SubscriptionManagement';
import PhishingSniffer from './components/PhishingSniffer';
import BillNegotiation from './components/BillNegotiation';
import GoalMicroSaving from './components/GoalMicroSaving';
import WhatIfScenario from './components/WhatIfScenario';
import FinancialMirror from './components/FinancialMirror';
import TaxPrep from './components/TaxPrep';
import CreditScoreBooster from './components/CreditScoreBooster';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route
            path="/"
            element={
              <div className="container mx-auto px-4 py-8">
                <Dashboard />
              </div>
            }
          />
          <Route path="/immune" element={<ImmuneSystem />} />
          <Route path="/freedom" element={<FreedomFund />} />
          <Route path="/split" element={<SmartSplit />} />
          <Route path="/philosophy" element={<PhilosophyOnboarding />} />
          <Route path="/subscriptions" element={<SubscriptionManagement />} />
          <Route path="/phishing" element={<PhishingSniffer />} />
          <Route path="/bills" element={<BillNegotiation />} />
          <Route path="/goals" element={<GoalMicroSaving />} />
          <Route path="/whatif" element={<WhatIfScenario />} />
          <Route path="/mirror" element={<FinancialMirror />} />
          <Route path="/tax" element={<TaxPrep />} />
          <Route path="/credit" element={<CreditScoreBooster />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;

