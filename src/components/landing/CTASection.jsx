import { Phone } from 'lucide-react';
import Button from '../ui/Button';

export default function CTASection() {
  return (
    <section className="py-20 bg-[#3D6B4F]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mb-4">
          Оформите защиту для вашей семьи
        </h2>
        <p className="font-body text-white/70 text-lg mb-8 max-w-md mx-auto">
          Один звонок сейчас — спокойствие на годы вперёд
        </p>

        <a
          href="tel:+79246300909"
          className="font-display text-4xl sm:text-5xl font-semibold text-white hover:text-white/80 transition-colors"
        >
          +7 (924) 630-09-09
        </a>

        <div className="mt-8">
          <Button
            as="a"
            href="tel:+79246300909"
            variant="white"
            size="lg"
            className="gap-2"
          >
            <Phone size={18} />
            Позвонить сейчас
          </Button>
        </div>
      </div>
    </section>
  );
}
