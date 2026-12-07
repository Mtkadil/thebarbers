import test from 'node:test';
import assert from 'node:assert/strict';
import {GALLERY_ITEMS, SHOPS} from '../config/barberConfig';
import {
  buildLocalBusinessJsonLd,
  filterGalleryItems,
  getSeoMetaForPath,
  getShopBookingAction,
  resolveInitialBookingState,
} from './bookingLogic';

test('resolveInitialBookingState defaults to hamza and first service', () => {
  const state = resolveInitialBookingState('');
  assert.equal(state.shopId, 'hamza');
  assert.equal(state.serviceId, 'taglio-uomo');
  assert.equal(state.barberId, SHOPS.hamza.barbers[0].id);
});

test('resolveInitialBookingState reads valid query params for simo and barba', () => {
  const state = resolveInitialBookingState('?negozio=simo&servizio=barba');
  assert.equal(state.shopId, 'simo');
  assert.equal(state.serviceId, 'barba');
  assert.equal(state.barberId, SHOPS.simo.barbers[0].id);
});

test('resolveInitialBookingState ignores invalid shop or service query params', () => {
  const state = resolveInitialBookingState('?negozio=unknown&servizio=invalid');
  assert.equal(state.shopId, 'hamza');
  assert.equal(state.serviceId, 'taglio-uomo');
});

test('getShopBookingAction detects empty vs configured external booking URLs', () => {
  const fallback = getShopBookingAction('hamza', {hamza: '', simo: ''});
  assert.equal(fallback.isExternalReady, false);
  assert.equal(fallback.href, '/prenota?negozio=hamza');

  const external = getShopBookingAction('simo', {
    hamza: '',
    simo: 'https://booking.example.com/simo',
  });
  assert.equal(external.isExternalReady, true);
  assert.equal(external.href, 'https://booking.example.com/simo');
});

test('filterGalleryItems returns all items or filters by shopId', () => {
  assert.equal(filterGalleryItems(GALLERY_ITEMS, 'all').length, GALLERY_ITEMS.length);
  const hamzaItems = filterGalleryItems(GALLERY_ITEMS, 'hamza');
  const simoItems = filterGalleryItems(GALLERY_ITEMS, 'simo');
  assert.ok(hamzaItems.length > 0);
  assert.ok(simoItems.length > 0);
  assert.ok(hamzaItems.every((item) => item.shopId === 'hamza'));
  assert.ok(simoItems.every((item) => item.shopId === 'simo'));
});

test('buildLocalBusinessJsonLd outputs two BarberShop entries with exact addresses', () => {
  const schemas = buildLocalBusinessJsonLd(SHOPS, 'https://thebarbersfossano.it');
  assert.equal(schemas.length, 2);
  assert.equal(schemas[0].name, 'The Barbers Hamza');
  assert.equal(schemas[0].address.streetAddress, 'Via Emanuele Filiberto 6b');
  assert.equal(schemas[0].address.addressLocality, 'Fossano');
  assert.equal(schemas[1].name, 'The Barbers Simo');
  assert.equal(schemas[1].address.streetAddress, 'Via Orfanotrofio 3c');
  assert.equal(schemas[1].address.addressLocality, 'Fossano');
});

test('getSeoMetaForPath provides Fossano barber keywords for every route', () => {
  const routes = ['/', '/hamza', '/simo', '/servizi', '/galleria', '/prenota', '/contatti'];
  for (const route of routes) {
    const meta = getSeoMetaForPath(route);
    assert.ok(meta.title.includes('Fossano'));
    assert.ok(meta.description.length >= 60);
  }
});
