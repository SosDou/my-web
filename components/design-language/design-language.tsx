import type { PageProps } from "@/i18n/config";
import Breadcrumb from "@/components/ui/breadcrumb";
import { translation } from "@/i18n/translation";
import { TableOfContents, type TableOfContentsItem } from "@/components/ui/table-of-contents";
import styles from "./design-language.module.css";

export default async function DesignLanguage({ params }: PageProps) {
  const t = await translation(params, "designLanguage");
  const principles = [t.principles.clarity, t.principles.rhythm, t.principles.continuity];
  const colors = [
    { label: t.color.primary, value: "#55CDFC", swatchClass: styles.primarySwatch },
    { label: t.color.secondary, value: "#F7A8B8", swatchClass: styles.secondarySwatch },
    { label: t.color.surface, value: t.color.themeValue, swatchClass: styles.surfaceSwatch },
    { label: t.color.muted, value: t.color.themeValue, swatchClass: styles.mutedSwatch },
  ];
  const typeRows = [
    { label: t.type.displayLabel, measure: "40 / 48 px", sample: t.type.display, sampleClass: styles.displaySample },
    { label: t.type.titleLabel, measure: "32 / 40 px", sample: t.type.titleSample, sampleClass: styles.titleSample },
    { label: t.type.bodyLabel, measure: "16 / 24 px", sample: t.type.bodySample, sampleClass: styles.bodySample },
    { label: t.type.codeLabel, measure: "14 / 22 px", sample: t.type.codeSample, sampleClass: styles.codeSample },
  ];
  const corners = [
    { label: t.space.square, value: "0 px", previewClass: styles.squareCorner },
    { label: t.space.small, value: "4 px", previewClass: styles.smallCorner },
    { label: t.space.medium, value: "8 px", previewClass: styles.mediumCorner },
    { label: t.space.large, value: "12 px", previewClass: styles.largeCorner },
    { label: t.space.pill, value: t.space.full, previewClass: styles.fullCorner },
  ];
  const tableOfContents: TableOfContentsItem[] = [
    { id: "design-language-title", label: t.title, level: 1 },
    { id: "principles-title", label: t.sections.principles, level: 2 },
    { id: "color-title", label: t.sections.color, level: 2 },
    { id: "type-title", label: t.sections.type, level: 2 },
    { id: "space-title", label: t.sections.space, level: 2 },
    { id: "spacing-title", label: t.space.spacing, level: 3 },
    { id: "shape-title", label: t.space.shape, level: 3 },
    { id: "components-title", label: t.sections.components, level: 2 },
    { id: "actions-title", label: t.components.actions, level: 3 },
    { id: "cards-title", label: t.components.cardTitle, level: 3 },
    { id: "motion-title", label: t.components.motion, level: 3 },
  ];

  return (
    <article className={`page-container page-shell relative ${styles.page}`}>
      <Breadcrumb params={params} currentPage={t.title} />
      <TableOfContents
        ariaLabel={t.tableOfContents.ariaLabel}
        title={t.tableOfContents.title}
        items={tableOfContents}
      />
      <header className={styles.intro}>
        <h1 id="design-language-title">{t.title}</h1>
        <p>{t.intro}</p>
      </header>

      <section className={styles.section} aria-labelledby="principles-title">
        <h2 id="principles-title">{t.sections.principles}</h2>
        <p>{t.principles.intro}</p>
        <dl className={styles.definitions}>
          {principles.map((item) => (
            <div className={styles.definition} key={item.title}>
              <dt>{item.title}</dt><dd>{item.description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={styles.section} aria-labelledby="color-title">
        <h2 id="color-title">{t.sections.color}</h2>
        <p>{t.color.intro}</p>
        <dl className={styles.specifications}>
          {colors.map(({ label, value, swatchClass }) => (
            <div className={styles.specification} key={label}>
              <dt>{label}</dt><dd className={styles.colorValue}><span className={`${styles.swatch} ${swatchClass}`} aria-hidden="true" />{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={styles.section} aria-labelledby="type-title">
        <h2 id="type-title">{t.sections.type}</h2>
        <p>{t.type.intro}</p>
        <dl className={styles.specifications}>
          {typeRows.map(({ label, measure, sample, sampleClass }) => (
            <div className={styles.typeSpecification} key={label}>
              <dt>{label}</dt><dd>{measure}</dd>
              <dd className={sampleClass}>{sample}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={styles.section} aria-labelledby="space-title">
        <h2 id="space-title">{t.sections.space}</h2>
        <p>{t.space.intro}</p>
        <h3 id="spacing-title">{t.space.spacing}</h3>
        <dl className={styles.specifications}>
          {[8, 16, 24, 32, 48].map((size) => (
            <div className={styles.spacingSpecification} key={size}>
              <dt>{size} px</dt>
              <dd className={styles.spacingPreview} style={{ gap: size }} aria-hidden="true">
                <span /><span />
              </dd>
            </div>
          ))}
        </dl>
        <h3 id="shape-title">{t.space.shape}</h3>
        <dl className={styles.specifications}>
          {corners.map(({ label, value, previewClass }) => (
            <div className={styles.cornerSpecification} key={label}>
              <dt>{label}</dt><dd>{value}</dd>
              <dd className={styles.cornerPreviewCell}>
                <span className={`${styles.cornerPreview} ${previewClass}`} aria-hidden="true" />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={styles.section} aria-labelledby="components-title">
        <h2 id="components-title">{t.sections.components}</h2>
        <p>{t.components.intro}</p>
        <h3 id="actions-title">{t.components.actions}</h3>
        <p>{t.components.actionsDescription}</p>
        <div className={styles.actionSamples} aria-label={t.components.actions}>
          <span className={styles.primaryAction}>{t.components.primaryAction}</span>
          <span className={styles.secondaryAction}>{t.components.secondaryAction}</span>
          <span className={styles.quietAction}>{t.components.quietAction}</span>
        </div>
        <h3 id="cards-title">{t.components.cardTitle}</h3>
        <p>{t.components.cardBody}</p>
        <div className={styles.cardGrid}>
          <article className={styles.sampleCard}>
            <h4>{t.components.textCardTitle}</h4>
            <p>{t.components.textCardBody}</p>
          </article>
          <article className={styles.sampleCard}>
            <p className={styles.cardLabel}>{t.components.metricCardLabel}</p>
            <p className={styles.cardMetric}>{t.components.metricCardValue}</p>
            <p>{t.components.metricCardNote}</p>
          </article>
          <article className={styles.sampleCard}>
            <h4>{t.components.listCardTitle}</h4>
            <ul className={styles.cardList}>
              <li>{t.components.listCardFirst}</li>
              <li>{t.components.listCardSecond}</li>
              <li>{t.components.listCardThird}</li>
            </ul>
          </article>
        </div>
        <h3 id="motion-title">{t.components.motion}</h3>
        <p>{t.components.motionDescription}</p>
        <dl className={styles.specifications}>
          <div className={styles.motionSpecification}>
            <dt>{t.components.fast}</dt><dd>120 ms</dd>
            <dd className={styles.motionPreviewCell}><span className={`${styles.motionPreview} ${styles.fastMotion}`} aria-hidden="true" /></dd>
          </div>
          <div className={styles.motionSpecification}>
            <dt>{t.components.normal}</dt><dd>180 ms</dd>
            <dd className={styles.motionPreviewCell}><span className={`${styles.motionPreview} ${styles.normalMotion}`} aria-hidden="true" /></dd>
          </div>
          <div className={styles.motionSpecification}>
            <dt>{t.components.slow}</dt><dd>240 ms</dd>
            <dd className={styles.motionPreviewCell}><span className={`${styles.motionPreview} ${styles.slowMotion}`} aria-hidden="true" /></dd>
          </div>
        </dl>
      </section>
    </article>
  );
}
