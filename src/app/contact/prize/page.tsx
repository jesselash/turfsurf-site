import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import PrizeClaimForm from '@/components/PrizeClaimForm';

export const metadata = {
  title: 'Pick a sticker, winner | Turf Surf',
  description: 'Claim your Turf Surf pong prize.',
};

export default function PrizeClaim() {
  return (
    <main className="bg-white">
      <PageHeader title="Pick a sticker, winner" />

      <section className="bg-white px-6 pb-20 pt-20 md:px-12 md:pb-28 md:pt-[72px]">
        <div className="mx-auto max-w-[1080px]">
          <PrizeClaimForm />
        </div>
      </section>

      <Footer />
    </main>
  );
}
