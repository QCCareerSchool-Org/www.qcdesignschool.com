import type { Metadata } from 'next';
import { headers } from 'next/headers';
import type { FC } from 'react';

import HeroImage from './background-po.jpg';
import { BottomSection } from '../_components/bottomSection';
import { CertificationSection } from '../_components/certificationSection';
import { Header } from '../_components/header';
import { HowYoullLearnSection } from '../_components/howYoullLearnSection';
import { JoinQCSection } from '../_components/joinQCSection';
import CertificationBackgroundImage from '@/app/(main)/online-courses/professional-organizing/cert-bg.jpg';
import { ActiveCampaignForm } from '@/components/activeCampaignForm';
import { BackgroundImage } from '@/components/backgroundImage';
import CertificationIcon from '@/components/certificationLogos/aiop.svg';
import { FormCard } from '@/components/formCard';
import { FormWrapper } from '@/components/formWrapper';
import { GoogleReviewSection } from '@/components/googleReviewSection';
import DownloadIcon from '@/components/icons/download.svg';
import { CourseJsonLd } from '@/components/jsonLd/course';
import { PromoSection } from '@/components/promoSection';
import { DefaultStatsSection } from '@/components/statsSection/default';
import { SupportSection } from '@/components/supportSection';
import type { TestimonialId } from '@/components/testimonial/data';
import { TestimonialWallSection } from '@/components/testimonialWallSection';
import { getAdClick } from '@/lib/getAdClick';
import { getParam } from '@/lib/getParam';
import { getServerData } from '@/lib/getServerData';

export const metadata: Metadata = {
  title: 'Free Professional Organizing Course Catalog',
  description: 'Download the QC Professional Organizing Course catalog to learn client strategies, decluttering techniques, and start your own organizing business!',
  alternates: { canonical: '/professional-organizing-course-catalog' },
};

const testimonialIds: TestimonialId[] = [ 'TD-0002', 'TD-0016', 'TD-0006', 'TD-0015', 'TD-0011', 'TD-0004' ];

const ProfessionalOrganizingCourseCatalogPage: FC<PageProps<'/professional-organizing-course-catalog'>> = async props => {
  const { countryCode, provinceCode, date } = await getServerData(props.searchParams);
  const searchParams = await props.searchParams;
  const { gclid, gbraid, wbraid, msclkid, sessionAttributes } = await getAdClick(props.searchParams);
  const utmSource = getParam(searchParams.utm_source);
  const utmMedium = getParam(searchParams.utm_medium);
  const utmCampaign = getParam(searchParams.utm_campaign);
  const utmContent = getParam(searchParams.utm_content);
  const utmTerm = getParam(searchParams.utm_term);
  const headerList = await headers();
  const referrer = headerList.get('referer');

  return (
    <>
      <CourseJsonLd courseCode="po" />
      <Header countryCode={countryCode} buttonContent={<><span className="text-light"><DownloadIcon height="14" className="me-2" style={{ position: 'relative', top: -1 }} /></span><span className="d-none d-sm-inline">Get Your Free </span>Catalog</>} />
      <section className="text-white">
        <BackgroundImage src={HeroImage} priority />
        <div className="container">
          <div className="row g-0">
            <div className="col-12 col-md-7 col-lg-6 col-xl-5">
              <FormCard>
                <h1 className="h2 mb-3 text-navy">Become a Professional Organizer</h1>
                <h3 className="h6 mb-4 text-navy">Download the Free Course Catalog</h3>
                <FormWrapper>
                  <ActiveCampaignForm
                    successLocation={`${process.env.NEXT_PUBLIC_HOST ?? 'https://www.qcdesignschool.com'}/thank-you-professional-organizing-course-catalog`}
                    requiredIds={[ 53n ]}
                    optionalIds={[ 52n ]}
                    gclid={gclid}
                    gbraid={gbraid}
                    wbraid={wbraid}
                    msclkid={msclkid}
                    sessionAttributes={sessionAttributes}
                    utmSource={utmSource}
                    utmMedium={utmMedium}
                    utmCampaign={utmCampaign}
                    utmContent={utmContent}
                    utmTerm={utmTerm}
                    referrer={referrer}
                    placeholders
                    countryCode={countryCode}
                  />
                </FormWrapper>
              </FormCard>
            </div>
          </div>
        </div>
      </section>
      <PromoSection date={date} countryCode={countryCode} />
      <HowYoullLearnSection courseCode="po" graduateTitle="Advanced International Organizing Professional™ (AIOP™)" countryCode={countryCode} provinceCode={provinceCode} />
      <CertificationSection backgroundImageSrc={CertificationBackgroundImage} certification={<CertificationIcon title="Advanced International Organizing Professional (AIOP) certification" />}>
        <h2 className="h3">Your Professional Organizing Certification</h2>
        <p>Once you've completed the Professional Organizing course online, you'll graduate with the Advanced International Organizing Professional (AIOP) certificate. This internationally recognized professional designation is yours to use for life.</p>
        <p>This certificate demonstrates that you have successfully completed professional organizing design training and you possess all the skills and knowledge required to be successful in the industry.</p>
        <h3 className="h5">What Your Certification Unlocks</h3>
        <ul className="mb-0">
          <li>Launch your own home design and organizing business with comprehensive business training included in your course</li>
          <li>Secure a position at an established design and decorating firm</li>
          <li>Design and organize spaces for individual clients or corporate offices</li>
          <li>Work for corporations or businesses to implement organizing systems</li>
        </ul>
      </CertificationSection>
      <TestimonialWallSection className="bg-light" testimonialIds={testimonialIds} showProvinceCodes={countryCode === 'CA'} courseCodes={[ 'po' ]} schemaCourseId="#course" />
      <DefaultStatsSection />
      <JoinQCSection />
      <GoogleReviewSection courseCode="po" schemaCourseId="#course" />
      <SupportSection date={date} />
      <BottomSection />
    </>
  );
};

export default ProfessionalOrganizingCourseCatalogPage;
