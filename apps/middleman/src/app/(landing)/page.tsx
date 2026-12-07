import type { Metadata } from 'next'
import LandingPage from './components/LandingPage'

export const metadata: Metadata = {
  title: 'Nodefleet Staking - Non-custodial POKT staking',
  description: 'Non-custodial $POKT staking with Nodefleet: your wallet stays the owner of your suppliers, Nodefleet runs the infrastructure.',
}

export default function Landing() {
    return <LandingPage />;
}
