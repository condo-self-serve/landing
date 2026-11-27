import { useCopy } from '../i18n';
import NotFoundPage from './NotFoundPage';

/** The privacy policy or the terms: plain prose from the locale's legal copy. */
export default function LegalPage({ doc }: { doc: 'privacy' | 'terms' }) {
  const legal = useCopy().legal;
  if (!legal) return <NotFoundPage />;
  const copy = legal[doc];
  const columns = legal.processorColumns;

  return (
    <main>
      <section className="section">
        <div className="container legal">
          <h1>{copy.title}</h1>
          <p className="legal__updated">
            {legal.updatedLabel}: {copy.updated}
          </p>
          <p className="lede">{copy.intro}</p>

          {copy.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.body.map((block, index) =>
                typeof block === 'string' ? (
                  <p key={index}>{block}</p>
                ) : (
                  <ul key={index}>
                    {block.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ),
              )}
              {section.processors && (
                <div className="legal__table">
                  <table>
                    <thead>
                      <tr>
                        <th>{columns.name}</th>
                        <th>{columns.purpose}</th>
                        <th>{columns.data}</th>
                        <th>{columns.location}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {legal.processors.map((row) => (
                        <tr key={row.name}>
                          <td>{row.name}</td>
                          <td>{row.purpose}</td>
                          <td>{row.data}</td>
                          <td>{row.location}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}
        </div>
      </section>
    </main>
  );
}
