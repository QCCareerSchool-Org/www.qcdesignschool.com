import type { FC } from 'react';

import { gbpCountry } from '@/domain/currency';

interface Props {
  countryCode: string;
}

export const ChristmasSection2025: FC<Props> = ({ countryCode }) => (
  <section style={{ backgroundColor: '#d00' }}>
    <div className="container text-center">
      <div className="row justify-content-center mt-2">
        <div className="col-12 col-md-10 col-lg-8 col-xl-7 text-white">
          <h2 className="mb-3">Start 2027 Strong With a FREE 2nd Course + {gbpCountry(countryCode) ? '£100' : '$100'} OFF</h2>
          <a className="btn btn-dark btn-lg" href="https://enroll.qcdesignschool.com">Enroll Now</a>
        </div>
      </div>
    </div>
  </section>
);
