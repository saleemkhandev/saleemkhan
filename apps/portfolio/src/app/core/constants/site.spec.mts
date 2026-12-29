import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { buildJsonLd, SITE } from './site.ts';

describe('SITE.navigation', () => {
  it('includes a Blog item that points at the public Blog mount', () => {
    const blog = SITE.navigation.find((item) => item.label === 'Blog');

    assert.ok(blog);
    assert.equal(blog.href, '/blog');
  });

  it('includes a Contact item that points at the homepage contact section', () => {
    const contact = SITE.navigation.find((item) => item.label === 'Contact');

    assert.ok(contact);
    assert.equal(contact.href, '#contact');
  });
});

describe('buildJsonLd', () => {
  it('builds schema.org graph with website, person, and profile page nodes', () => {
    const jsonLd = buildJsonLd();
    const graph = jsonLd['@graph'];

    assert.equal(jsonLd['@context'], 'https://schema.org');
    assert.ok(Array.isArray(graph));

    const website = graph.find(
      (node) =>
        typeof node === 'object' &&
        node !== null &&
        '@type' in node &&
        node['@type'] === 'WebSite',
    );
    const person = graph.find(
      (node) =>
        typeof node === 'object' &&
        node !== null &&
        '@type' in node &&
        node['@type'] === 'Person',
    );
    const profilePage = graph.find(
      (node) =>
        typeof node === 'object' &&
        node !== null &&
        '@type' in node &&
        node['@type'] === 'ProfilePage',
    );

    assert.ok(website);
    assert.ok(person);
    assert.ok(profilePage);
    assert.equal(
      typeof person === 'object' && person !== null && 'name' in person
        ? person.name
        : undefined,
      SITE.name,
    );
    assert.equal(
      typeof person === 'object' &&
        person !== null &&
        'alternateName' in person
        ? person.alternateName
        : undefined,
      SITE.fullName,
    );
    assert.deepEqual(
      typeof website === 'object' &&
        website !== null &&
        'alternateName' in website
        ? website.alternateName
        : undefined,
      [SITE.fullName, 'saleemkhan.dev'],
    );
    assert.equal(
      typeof profilePage === 'object' &&
        profilePage !== null &&
        'dateModified' in profilePage
        ? profilePage.dateModified
        : undefined,
      SITE.contentUpdatedAt,
    );
    assert.deepEqual(
      typeof person === 'object' &&
        person !== null &&
        'mainEntityOfPage' in person
        ? person.mainEntityOfPage
        : undefined,
      { '@id': `${SITE.domain}/#profilepage` },
    );
    assert.deepEqual(
      typeof profilePage === 'object' &&
        profilePage !== null &&
        'mainEntity' in profilePage
        ? profilePage.mainEntity
        : undefined,
      { '@id': `${SITE.domain}/#person` },
    );

    // Ensure the graph serializes as valid JSON for HTML embedding.
    assert.doesNotThrow(() => JSON.parse(JSON.stringify(jsonLd)));
  });

  it('keeps the meta description within a typical SERP length', () => {
    assert.ok(SITE.description.length <= 160);
    assert.ok(SITE.description.length >= 120);
  });
});
