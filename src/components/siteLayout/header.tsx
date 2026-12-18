import type { FC } from 'react';

import styles from './header.module.css';
import { MainNav } from './mainNav';
import { PromoBanner } from './promoBanner';
// import { CanadaHeader } from '../canadaHeader';
import { december23 } from '../../periods';
import { gbpCountry } from '@/domain/currency';

interface Props {
  date: number;
  countryCode: string;
  provinceCode: string | null;
}

export const Header: FC<Props> = props => {
  return (
    <header className={`${styles.header} flex-shrink-0`} style={{ position: 'sticky', top: 0, zIndex: 1050, width: '100%' }}>
      <InnerBanner {...props} />
      <MainNav countryCode={props.countryCode} provinceCode={props.provinceCode} />
    </header>
  );
};

const InnerBanner: FC<Props> = ({ date, countryCode }) => {
  // if (countryCode === 'CA') {
  //   return <CanadaHeader />;
  // }
  if (december23.contains(date)) {
    return (
      <PromoBanner date={date} promotionPeriod={december23.toDTO()}>
        Start 2027 Strong With a FREE 2nd Course + {gbpCountry(countryCode) ? '£100' : '$100'} OFF
      </PromoBanner>
    );
  }
};
