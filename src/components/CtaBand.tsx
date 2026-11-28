import { Button } from 'antd';
import { ArrowRightOutlined } from '@ant-design/icons';
import type { CtaCopy } from '../i18n/types';
import { useDemoRequest } from './DemoRequest';

/** The closing band of every page. Its button opens the "Book a demo" form: the product is shown in a conversation, not on the site. */
export default function CtaBand({ cta }: { cta: CtaCopy }) {
  const demo = useDemoRequest();

  return (
    <section className="section--ink cta-band">
      <div className="container">
        <h2>{cta.title}</h2>
        <p>{cta.body}</p>
        <Button type="primary" size="large" onClick={demo.open} icon={<ArrowRightOutlined />} iconPosition="end">
          {cta.button}
        </Button>
        {demo.modal}
      </div>
    </section>
  );
}
