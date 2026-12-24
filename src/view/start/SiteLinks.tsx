import { SITE_LINK_GROUPS } from '@/core/start/site-links';
import { LinkList } from '../ui/LinkList';
import { PageSection } from '../ui/PageSection';

/** Linki z `/` do rankingów, zestawień i województw: statyczne strony spoza aplikacji, więc link przeładowuje dokument. */
export function SiteLinks() {
  return (
    <PageSection id="start-links" title="Dane według tematu i miejsca">
      <div className="flex flex-col gap-6">
        {SITE_LINK_GROUPS.map((group) => (
          <section key={group.id} aria-labelledby={`start-links-${group.id}`}>
            <h3 id={`start-links-${group.id}`} className="m-0 font-bold text-tusz">{group.title}</h3>
            <LinkList label={group.title} items={group.links.map((link) => ({ ...link, reloadDocument: true }))} />
          </section>
        ))}
      </div>
    </PageSection>
  );
}
