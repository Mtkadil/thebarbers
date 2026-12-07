import {SHOPS} from '../config/barberConfig';
import {buildLocalBusinessJsonLd} from '../utils/bookingLogic';

export function LocalBusinessSchema() {
  const origin =
    typeof window !== 'undefined' ? window.location.origin : '';
  const schemas = buildLocalBusinessJsonLd(SHOPS, origin);

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{__html: JSON.stringify(schemas)}}
    />
  );
}
