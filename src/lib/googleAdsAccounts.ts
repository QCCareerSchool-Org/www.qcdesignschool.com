export interface GoogleAdsAccount {
  /** Google Ads destination ID (e.g., AW-123456789). The account must be a destination of the Google tag container. */
  id: string;
  /** Send page views on client navigation from code. Workaround: the Google tag doesn't do it for this destination. */
  historyPageViews?: boolean;
  /** Conversion action labels. Conversions without a label aren't sent to this account. */
  conversionLabels: {
    lead?: string;
    sale?: string;
  };
}

const accounts: GoogleAdsAccount[] = [
  { id: 'AW-1071836607', conversionLabels: { lead: '5nunCL-7PhC_24v_Aw', sale: 'dnxcCMKIuVkQv9uL_wM' } },
  { id: 'AW-18609902542', conversionLabels: { lead: 'WRTcCPy9_sMdEM6n8qlF', sale: 'iajJCLu1_sMdEM6n8qlF' }, historyPageViews: true },
];

/** Google Ads accounts to send events to. Empty unless NEXT_PUBLIC_GOOGLE_ADS_ENABLED is 'true'. */
export const googleAdsAccounts: GoogleAdsAccount[] = process.env.NEXT_PUBLIC_GOOGLE_ADS_ENABLED === 'true' ? accounts : [];
