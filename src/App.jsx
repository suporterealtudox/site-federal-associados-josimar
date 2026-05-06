import Header from './components/Header';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import Plans from './components/Plans';
import HowItWorks from './components/HowItWorks';
import SignupSteps from './components/SignupSteps';
import AssociateBenefits from './components/AssociateBenefits';
import ReferralProgram from './components/ReferralProgram';
import EarningsCalculator from './components/EarningsCalculator';
import HowToRefer from './components/HowToRefer';
import ActivationInfo from './components/ActivationInfo';
import Faq from './components/Faq';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MobileCTA from './components/MobileCTA';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Benefits />
        <Plans />
        <HowItWorks />
        <SignupSteps />
        <AssociateBenefits />
        <ReferralProgram />
        <EarningsCalculator />
        <HowToRefer />
        <ActivationInfo />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MobileCTA />
    </>
  );
}
