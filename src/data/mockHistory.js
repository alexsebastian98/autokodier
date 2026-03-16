const categories = ['Cardiology', 'Pulmonology', 'Neurology', 'Gastroenterology', 'Endocrinology'];
const statuses = ['Accepted', 'Pending'];

const notes = [
  'Acute dyspnea with bilateral crackles and edema; decompensated heart failure likely.',
  'Persistent wheezing and reduced peak flow despite bronchodilator therapy.',
  'Sudden hemiparesis with speech disturbance, possible ischemic stroke.',
  'Recurrent epigastric pain with melena and positive occult blood.',
  'Marked hyperglycemia with elevated HbA1c in known type 2 diabetes.',
  'Fever, cough and right lower lobe infiltrate on chest imaging.',
  'Orthostatic dizziness and blood pressure drop on standing test.',
  'Generalized tonic-clonic seizure followed by postictal confusion.',
  'Right upper quadrant tenderness and positive Murphy sign.',
  'Unintentional weight loss with tremor and suppressed TSH.',
  'Acute chest discomfort with elevated troponin and dynamic ECG changes.',
  'Hypoxemia and increased work of breathing in COPD exacerbation.',
  'Sudden visual aura followed by pulsating unilateral headache.',
  'Diarrhea and vomiting with signs of moderate dehydration.',
  'Syncope episode after positional change with orthostatic hypotension.',
  'Aphasia resolved within 20 minutes suggestive of transient ischemia.',
  'Persistent reflux symptoms despite standard proton pump inhibitor dose.',
  'Insulin-dependent diabetes with recurrent hypoglycemia episodes.',
  'Ascites, jaundice and portal hypertension in chronic liver disease.',
  'Acute appendiceal irritation with right lower abdominal rebound pain.',
];

const topCodes = [
  ['I50.1', 'Heart failure'],
  ['J45.9', 'Asthma'],
  ['I63.9', 'Cerebral infarction'],
  ['K25.9', 'Gastric ulcer'],
  ['E11.9', 'Type 2 diabetes'],
  ['J18.0', 'Bronchopneumonia'],
  ['I95.1', 'Orthostatic hypotension'],
  ['G40.9', 'Epilepsy'],
  ['K81.0', 'Acute cholecystitis'],
  ['E05.9', 'Hyperthyroidism'],
  ['I21.9', 'Acute myocardial infarction'],
  ['J44.1', 'COPD exacerbation'],
  ['G43.9', 'Migraine'],
  ['K52.9', 'Gastroenteritis'],
  ['I95.1', 'Orthostatic hypotension'],
  ['G45.9', 'Transient ischemic attack'],
  ['K21.0', 'GERD with esophagitis'],
  ['E10.9', 'Type 1 diabetes'],
  ['K74.6', 'Liver cirrhosis'],
  ['K35.8', 'Acute appendicitis'],
];

export const mockHistory = Array.from({ length: 20 }).map((_, index) => {
  const dayOffset = 19 - index;
  const created = new Date();
  created.setDate(created.getDate() - dayOffset);
  created.setHours(8 + (index % 9), (index * 7) % 60, 0, 0);

  return {
    id: `history-${index + 1}`,
    timestamp: created.toISOString(),
    notePreview: notes[index],
    topCode: topCodes[index][0],
    topDescription: topCodes[index][1],
    confidence: Number((0.58 + (index % 8) * 0.05).toFixed(2)),
    category: categories[index % categories.length],
    status: statuses[index % statuses.length],
  };
});
