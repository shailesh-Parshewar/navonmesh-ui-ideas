export interface FaqItem {
  id: string
  question: string
  answer: string
  side: 'left' | 'right'
}

export const FAQ_DATA: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Who can enter Navonmesh 2027?',
    answer: 'Any college or university student (undergrad or postgrad) with a valid student ID. Solo or teams of 2–4 builders.',
    side: 'left',
  },
  {
    id: 'faq-2',
    question: 'Is there any registration fee?',
    answer: 'Zero! Navonmesh 2027 is ₹0 entry—including meals, Wi-Fi, workspace, and midnight coffee during the 36-hour sprint.',
    side: 'right',
  },
  {
    id: 'faq-3',
    question: 'Can we start coding before the event?',
    answer: 'No. All commits and prototypes must be built during the 36-hour window. Open-source libraries and APIs are welcome.',
    side: 'left',
  },
  {
    id: 'faq-4',
    question: 'What should we bring to the Pune arena?',
    answer: 'Your laptop, chargers, extension cords, student ID, and a hoodie. We handle power, mentors, and food.',
    side: 'right',
  },
]
