export interface BriefingBeat {
  id: string
  headline: string
  body: string
  source?: string
  sourceUrl?: string
}

export interface BoycottBriefing {
  boycottId: string
  beats: BriefingBeat[]
}

export const briefings: BoycottBriefing[] = [
  {
    boycottId: 'boycott-meta-may-2026',
    beats: [
      {
        id: 'meta-1',
        headline: 'Your data is the product.',
        body: 'Meta earned DKK 1,350 per Danish user in 2023 — by selling targeted ad slots built from your photos, messages, location, and browsing history. You never consented to that business model.',
        source: 'Meta Annual Report, 2023',
      },
      {
        id: 'meta-2',
        headline: 'A €1.2 billion GDPR fine.',
        body: 'In May 2023, Meta received the largest GDPR fine in history for illegally transferring EU user data to US servers. They paid, continued the practice, and are still operating in Denmark.',
        source: 'Irish DPC / European Data Protection Board, May 2023',
      },
      {
        id: 'meta-3',
        headline: 'Kids in the crosshairs.',
        body: "Internal Meta research — leaked by whistleblower Frances Haugen — showed the company knew Instagram worsened body image and depression in teenage girls. They hid the findings and kept the algorithm unchanged.",
        source: 'Wall Street Journal, Sep 2021',
      },
      {
        id: 'meta-4',
        headline: 'Democracy as collateral damage.',
        body: 'Researchers at Facebook itself found its algorithms actively promoted outrage and division because angry users engage more. The fix was shelved before the 2020 US election to avoid political backlash.',
        source: 'MIT Technology Review, Oct 2021',
      },
      {
        id: 'meta-5',
        headline: 'You can leave — and take your data.',
        body: 'GDPR gives you the right to download everything Meta holds on you and demand deletion. It takes 10 minutes. Sandkorn can generate the legal request automatically.',
      },
      {
        id: 'meta-6',
        headline: 'Join 874 people deleting Meta.',
        body: 'This month, 874 people in Denmark have committed to removing Meta from their lives. Each grain you add is one more signal that this is not acceptable.',
      },
    ],
  },
  {
    boycottId: 'boycott-wolt-apr-2026',
    beats: [
      {
        id: 'wolt-1',
        headline: '1,500 couriers. Zero rights.',
        body: "Wolt has around 1,500 couriers in Copenhagen. They are all classified as 'independent partners' — which means no sick pay, no holiday pay, no pension, and no guaranteed minimum wage.",
        source: 'Fagbladet 3F, 2023',
      },
      {
        id: 'wolt-2',
        headline: 'Working 100+ hours a week.',
        body: "Wolt's own data revealed around 300 cases where a courier apparently worked over 100 hours in a single week. That's only possible if multiple people share one account — which is illegal.",
        source: 'Fagbladet 3F, Sep 2023',
      },
      {
        id: 'wolt-3',
        headline: 'The state agrees: these are employees.',
        body: 'The Danish Tax Council ruled that Wolt couriers must be treated as employees for tax purposes. Wolt now withholds tax — but still denies couriers holiday pay, ATP, and sick pay.',
        source: 'Skatterådet / WageIndicator, May 2023',
      },
      {
        id: 'wolt-4',
        headline: 'A lawsuit that could change everything.',
        body: 'The Courier Association of Denmark is suing Wolt at Copenhagen City Court, demanding back-pay for holiday pay and ATP contributions. The case could set a precedent for all gig workers in Denmark.',
        source: 'Solidaritet.dk, Jan 2025',
      },
      {
        id: 'wolt-5',
        headline: 'Behind Wolt: DoorDash.',
        body: "Wolt was acquired by American delivery giant DoorDash in 2022 for €7 billion. DoorDash has a long history of fighting worker classification in the US. The pattern is the same.",
        source: 'Financial Times, Nov 2022',
      },
      {
        id: 'wolt-6',
        headline: 'Your order has a hidden cost.',
        body: "Every time you order through Wolt, you're paying someone who can't afford to get sick. A boycott puts pressure where it counts — on revenue.",
      },
      {
        id: 'wolt-7',
        headline: 'Join 312 people saying no.',
        body: "This month, 312 people in Denmark have committed to boycotting Wolt. Each grain you add makes the pile visible. Small actions, together, become something Wolt can't ignore.",
      },
    ],
  },
]

export function getBriefing(boycottId: string): BoycottBriefing | undefined {
  return briefings.find((b) => b.boycottId === boycottId)
}
