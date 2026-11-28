import Image from 'next/image';
import Link from 'next/link';
import type { ComponentProps, FC } from 'react';

import { CardPrice } from './cardPrice';
import ChevronIcon from './chevron-right.svg';
import styles from './index.module.scss';
import { SelectItemLink } from './selectItemLink';
import { getCertification } from '@/components/certificationLogos';
import { getHeroImage } from '@/components/hero/getHeroImage';
import { Subtitle } from '@/components/subtitle';
import type { CourseCode } from '@/domain/courseCode';
import { getCourseName } from '@/domain/courseCode';
import type { Price } from '@/domain/price';
import { fetchPrice } from '@/lib/fetchPrice';
import { getServerData } from '@/lib/getServerData';
import type { GAItemList, GAListItem } from '@/lib/gtag';

interface Props {
  courseCode: CourseCode;
  courseName?: string;
  subtitle?: string;
  description: string;
  href: string;
  message?: string;
  showPrice?: boolean;
  showEnrollLink?: boolean;
  enrollLink?: string;
  /** When set, clicking the card's links reports a GA4 select_item event for this list */
  itemList?: GAItemList;
  /** Zero-based position of this card in the item list */
  itemIndex?: number;
}

interface Selection {
  itemList: GAItemList;
  item: GAListItem;
}

const CardLink: FC<ComponentProps<typeof Link> & { selection?: Selection }> = ({ selection, ...props }) => (selection
  ? <SelectItemLink {...props} itemList={selection.itemList} item={selection.item} />
  : <Link {...props} />
);

export const CourseTuitionCard: FC<Props> = async props => {
  const { countryCode, provinceCode } = await getServerData();

  let price: Price | null = null;
  if (props.showPrice) {
    const priceResult = await fetchPrice([ props.courseCode ], countryCode, provinceCode);
    if (priceResult.success) {
      price = priceResult.value;
    }
  }

  const enrollLink = `${props.enrollLink ?? 'https://enroll.qcdesignschool.com'}?c=${encodeURIComponent(props.courseCode)}`;

  const selection: Selection | undefined = props.itemList && typeof props.itemIndex === 'number'
    ? { itemList: props.itemList, item: { item_id: props.courseCode, item_name: getCourseName(props.courseCode), index: props.itemIndex } } // eslint-disable-line camelcase
    : undefined;

  return (
    <div className={`${styles.courseCard} card`}>
      <div className={styles.imageWrapper}>
        <Image src={getHeroImage(props.courseCode)} className="card-img-top" fill style={{ objectFit: 'cover' }} alt="" />
        {price
          ? (
            <>
              <div className={styles.imageOverlay} />
              <div className={styles.overlayContent}>
                {props.subtitle && <Subtitle>{props.subtitle}</Subtitle>}
                <h3 className="h4 mb-0 text-white">{getCourseName(props.courseCode)}</h3>
              </div>
            </>
          )
          : (
            <div className={styles.overlayContent}>
              {getCertification(props.courseCode, 100)}
            </div>
          )}
        {props.message && <div className={styles.message}>{props.message}</div>}
      </div>
      <div className={`${styles.courseCardBody} card-body`}>
        <div>
          {!props.showPrice && (
            <>
              <h3 className="h5">{props.courseName ?? getCourseName(props.courseCode)}</h3>
            </>
          )}
          <p>{props.description}</p>
        </div>
        <div className="d-flex flex-column">
          {price && <CardPrice price={price} />}
          <div className="d-flex flex-column flex-sm-row justify-content-around">
            {props.showEnrollLink
              ? (
                <>
                  <CardLink selection={selection} href={props.href} className="d-xxl-none btn btn-outline-medium mb-2 mb-sm-0 me-sm-2" style={{ whiteSpace: 'nowrap' }}>Learn More</CardLink>
                  <CardLink selection={selection} href={props.href} className="d-none d-xxl-block btn btn-lg btn-outline-medium mb-2 mb-sm-0 me-sm-3" style={{ whiteSpace: 'nowrap' }}>Learn More</CardLink>
                  <CardLink selection={selection} href={enrollLink} className="d-xxl-none btn btn-dark" style={{ whiteSpace: 'nowrap' }}>Enroll Now</CardLink>
                  <CardLink selection={selection} href={enrollLink} className="d-none d-xxl-block btn btn-dark btn-lg" style={{ whiteSpace: 'nowrap' }}>Enroll Now</CardLink>
                </>
              )
              : (
                <>
                  <CardLink selection={selection} href={props.href} className="d-lg-none btn btn-none p-sm-0" style={{ whiteSpace: 'nowrap' }}>Learn More<span className="ms-3"><ChevronIcon /></span></CardLink>
                  <CardLink selection={selection} href={props.href} className="d-none d-lg-block btn btn-lg btn-none p-sm-0" style={{ whiteSpace: 'nowrap' }}>Learn More<span className="ms-3"><ChevronIcon /></span></CardLink>
                </>
              )}
          </div>
        </div>
      </div>
    </div>
  );
};
