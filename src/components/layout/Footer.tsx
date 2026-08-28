import { Code2, Building2, MapPin, Mail, Phone, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { BUSINESS } from '@/lib/constants';

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t border-border pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Code2 className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold tracking-tight">{BUSINESS.shortName}</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Connecting businesses with verified manufacturers worldwide. We source, quality control, and deliver physical goods with reliable logistics.
            </p>
          </div>

          {/* Business Details (Airwallex compliance) */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Business Details</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Building2 className="h-4 w-4 mt-0.5 shrink-0 text-primary/70" />
                <span>{BUSINESS.name}<br/>(Reg: {BUSINESS.registrationNumber})</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-primary/70" />
                <span>{BUSINESS.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-primary/70" />
                <span>Law: {BUSINESS.governingLaw}</span>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Contact Us</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-primary/70" />
                <a href={`mailto:${BUSINESS.email}`} className="hover:text-foreground transition-colors">
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-primary/70" />
                <a href={`tel:${BUSINESS.phone}`} className="hover:text-foreground transition-colors">
                  {BUSINESS.phone}
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Legal Policies</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link href="/policies/terms" className="hover:text-foreground transition-colors">Terms & Conditions</Link>
              </li>
              <li>
                <Link href="/policies/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/policies/refund" className="hover:text-foreground transition-colors">Refund & Return Policy</Link>
              </li>
              <li>
                <Link href="/policies/shipping" className="hover:text-foreground transition-colors">Shipping & Delivery Policy</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span>Secure payments powered by Airwallex</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
